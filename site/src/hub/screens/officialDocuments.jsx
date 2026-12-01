import { useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Article, Envelope, FileText, Medal, NotePencil } from "@phosphor-icons/react";
import { httpsCallable } from "firebase/functions";
import { useAuth } from "../../auth/AuthProvider";
import { functions } from "../../lib/firebase-functions";
import {
  DOCUMENT_ISSUERS, DOCUMENT_TYPES, DOCUMENT_TEMPLATES, canUseDocumentTemplate, canIssueDocument, mergeDocumentBody,
} from "../../../functions/shared/official-documents.js";
import { useLoad } from "../data";
import { Loading, PageHeader, Section } from "../ui";
import "./official-documents.css";

const call = (action, payload) => httpsCallable(functions, "officialDocuments")({ action, ...payload }).then(({ data }) => data);
const officeAccess = (roles) => roles.some((role) => DOCUMENT_ISSUERS.includes(role));
const kindIcons = { letter: Article, letterhead: FileText, certificate: Medal, memo: NotePencil, invitation: Envelope };
const statusLabels = { draft: "Draft", submitted: "Awaiting review", issued: "Issued" };
const dateFormat = new Intl.DateTimeFormat("en-MY", { dateStyle: "long", timeZone: "Asia/Kuala_Lumpur" });
const formatDate = (date) => date ? dateFormat.format(new Date(date)) : "";
const printUrl = (id) => `/hub/letters/print/${id}`;
const jubileeAsset = "/assets/official-documents/srss25-letterhead-v1.png";

function documentError(error) {
  if (error?.code === "functions/internal" || error?.code === "functions/unavailable") {
    return "The document service did not respond. Refresh the list to check the latest status.";
  }
  return error?.message || "The document could not be loaded.";
}

function openDialog(dialog) {
  dialog.showModal();
  return () => dialog.close();
}

function SchoolBrand({ school }) {
  return <header className="official-brand">
    <img src="/assets/srss-logo.png" alt="" />
    <div><strong>{school.name}</strong><span>{school.code} · {school.motto}</span><span>{school.address}</span></div>
  </header>;
}

function Signature({ signatory }) {
  if (!signatory) return null;
  return <div className="official-signature"><span className="official-signature-line" /><strong>{signatory.name}</strong><span>{signatory.title}</span></div>;
}

function DocumentSheet({ output, preview = false }) {
  const { kind, school, signatory, reference, jubilee } = output;
  if (jubilee) return <article className="official-sheet official-jubilee" aria-label="SRSS25 school letterhead">
    <img src={jubileeAsset} alt="Sekolah Rendah Sathya Sai SRSS25 letterhead" />
  </article>;
  const blank = kind === "letterhead";
  const certificate = kind === "certificate";
  const invitation = kind === "invitation";
  const memo = kind === "memo";
  const title = output.title || "Document title";
  return <article className={`official-sheet official-sheet-${kind}`}>
    <SchoolBrand school={school} />
    {!blank && <>
      {certificate ? <>
        <h1>{title}</h1>
        <p className="official-presented">Presented to</p>
        <p className="official-honouree">{output.recipient || "Recipient name"}</p>
      </> : <>
        <div className="official-sheet-meta"><span>{formatDate(output.date)}</span><span>{reference}</span></div>
        {memo && <p className="official-memo-label">Internal memo</p>}
        <h1>{title}</h1>
        <p className="official-recipient">{memo && <strong>To: </strong>}{output.recipient || "Recipient"}{output.address && <><br />{output.address}</>}</p>
        {memo && <p><strong>From: </strong>{output.from}</p>}
      </>}
      <div className="official-copy">{output.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      {invitation && <dl className="official-invite-details">
        <div><dt>Date and time</dt><dd>{output.values.when}</dd></div>
        <div><dt>Venue</dt><dd>{output.values.where}</dd></div>
        <div><dt>RSVP</dt><dd>{output.values.rsvp}</dd></div>
      </dl>}
      {output.note && <p className="official-copy">{output.note}</p>}
      <div className="official-signoff">
        <Signature signatory={signatory} />
        {certificate && <p>{formatDate(output.date)}{reference && <> · {reference}</>}</p>}
      </div>
    </>}
    {!certificate && <footer className="official-sheet-footer">{school.phone} · {school.email}</footer>}
    {preview && !blank && <p className="official-draft-mark">Draft preview</p>}
  </article>;
}

function Editor({ entry, config, templates, onClose, onChanged }) {
  const { roles, user } = useAuth();
  const navigate = useNavigate();
  const dialog = useRef();
  const titleId = useId();
  const [templateId, setTemplateId] = useState(entry.record?.templateId || templates[0].id);
  const template = templates.find((item) => item.id === templateId);
  const [record, setRecord] = useState(entry.record);
  const [id] = useState(() => entry.record?.id || crypto.randomUUID());
  const [draft, setDraft] = useState(() => entry.record?.draft || initialDraft(template, config.date));
  const [mode, setMode] = useState(() =>
    entry.record && (entry.record.status === "submitted" || entry.record.authorUid !== user.uid) ? "preview" : "edit"
  );
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const canEdit = !record || (record.status === "draft" ? record.authorUid === user.uid : officeAccess(roles));
  const canIssue = canIssueDocument(template, roles);
  const blank = template.kind === "letterhead";
  const certificate = template.kind === "certificate";
  const memo = template.kind === "memo";

  useEffect(() => openDialog(dialog.current), []);

  function close() {
    if (busy) return;
    if (dirty && !confirmClose) {
      setConfirmClose(true);
      return;
    }
    onClose();
  }

  function set(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
    setDirty(true);
    setConfirmClose(false);
    setConfirmDiscard(false);
  }

  function chooseTemplate(value) {
    const next = templates.find((item) => item.id === value);
    setTemplateId(value);
    setDraft(initialDraft(next, config.date));
    setDirty(true);
    setConfirmClose(false);
  }

  async function act(action) {
    if (busy) return;
    setBusy(action);
    setError("");
    try {
      const revision = record?.revision ?? 0;
      if (action === "save" || action === "savePreview") {
        const saved = await call("save", { id, revision, templateId, draft });
        setRecord(saved);
        setDraft(saved.draft);
        setDirty(false);
        setConfirmClose(false);
        onChanged();
        if (action === "savePreview") setMode("preview");
      } else {
        await call(action, { id, revision });
        onClose();
        onChanged(action === "submit" ? "Sent to the school office for review." : action === "discard" ? "Draft discarded." : "");
        if (action === "issue") navigate(printUrl(id));
      }
    } catch (failure) {
      setError(documentError(failure));
    } finally {
      setBusy("");
    }
  }

  const output = {
    ...draft, kind: template.kind, body: mergeDocumentBody(template, draft.values),
    school: config.school, jubilee: template.jubilee, signatory: config.signatories.find(({ id }) => id === draft.signatoryId),
  };

  return <dialog ref={dialog} className="hub-dialog official-dialog" aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); close(); }}>
    <header className="hub-dialog-head">
      <h2 id={titleId}>{mode === "preview" ? "Review document" : record ? "Edit document" : `Create ${DOCUMENT_TYPES[template.kind].label.toLowerCase()}`}</h2>
      <button type="button" className="hub-button hub-button-quiet" disabled={Boolean(busy)} onClick={close}>Close</button>
    </header>
    {confirmClose && <div className="official-confirm"><p>You have unsaved changes.</p><button type="button" className="hub-button hub-button-quiet" onClick={onClose}>Close without saving</button> <button type="button" className="hub-button hub-button-quiet" onClick={() => setConfirmClose(false)}>Keep editing</button></div>}
    {error && <p className="hub-error" role="alert">{error}</p>}
    {mode === "edit" ? <form className="hub-form official-form" inert={Boolean(busy)} onSubmit={(event) => { event.preventDefault(); act("savePreview"); }}>
      <label>Template<select value={templateId} disabled={Boolean(record || busy)} onChange={(event) => chooseTemplate(event.target.value)}>
        {templates.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>
      {!blank && <>
        <div className="hub-form-row">
          <label>{template.kind === "letter" || memo ? "Subject" : "Title"}<input required value={draft.title} maxLength={certificate ? 90 : 180} onChange={(event) => set("title", event.target.value)} /></label>
          <label>Document date<input required type="date" value={draft.date} onChange={(event) => set("date", event.target.value)} /></label>
        </div>
        <div className="hub-form-row">
          <label>{certificate ? "Name on certificate" : memo ? "To" : "Recipient"}<input required maxLength={180} value={draft.recipient} onChange={(event) => set("recipient", event.target.value)} /></label>
          {memo && <label>From<input required maxLength={120} value={draft.from} onChange={(event) => set("from", event.target.value)} /></label>}
        </div>
        {template.kind === "letter" && <label>Postal address <small>Optional</small><textarea rows={2} maxLength={400} value={draft.address} onChange={(event) => set("address", event.target.value)} /></label>}
        {template.fields.map(({ id, label, max, type }) => {
          const props = { required: true, maxLength: max, value: draft.values[id] || "", onChange: (event) => set("values", { ...draft.values, [id]: event.target.value }) };
          return <label key={id}>{label}{type === "textarea" ? <textarea rows={4} {...props} /> : <input {...props} />}</label>;
        })}
        <label>Additional message <small>Optional</small><textarea rows={2} maxLength={certificate ? 240 : 1400} value={draft.note} onChange={(event) => set("note", event.target.value)} /></label>
        <label>Signatory<select value={draft.signatoryId} onChange={(event) => set("signatoryId", event.target.value)}>
          <option value="">Choose a signatory</option>
          {draft.signatoryId && !output.signatory && <option value={draft.signatoryId} disabled>Signatory is no longer active</option>}
          {config.signatories.map(({ id, name, title }) => <option key={id} value={id}>{name} · {title}</option>)}
        </select></label>
      </>}
      <div className="hub-form-actions">
        <button className="hub-button" disabled={Boolean(busy)} type="submit">Save &amp; preview</button>
        <button className="hub-button hub-button-quiet" disabled={Boolean(busy)} type="button" onClick={() => act("save")}>Save draft</button>
        {record?.status === "draft" && record.authorUid === user.uid && <button className="hub-button hub-button-quiet official-discard" disabled={Boolean(busy)} type="button" onClick={() => setConfirmDiscard(true)}>Discard draft</button>}
      </div>
      {confirmDiscard && <div className="official-confirm"><p>Discard this saved draft?</p><button type="button" disabled={Boolean(busy)} className="hub-button" onClick={() => act("discard")}>Discard draft</button> <button type="button" className="hub-button hub-button-quiet" onClick={() => setConfirmDiscard(false)}>Keep draft</button></div>}
    </form> : <>
      <div className="official-preview"><DocumentSheet output={output} preview /></div>
      {!canEdit && record.status === "draft" && <p className="hub-hint">The author can submit this draft when it is ready.</p>}
      {!blank && canIssue && canEdit && !output.signatory && <p className="hub-hint">Choose an active signatory before issuing.</p>}
      <div className="hub-form-actions official-review-actions">
        {canEdit && <button type="button" className="hub-button hub-button-quiet" disabled={Boolean(busy)} onClick={() => setMode("edit")}>Back to details</button>}
        {canEdit && canIssue && <button type="button" className="hub-button" disabled={Boolean(busy) || (!blank && !output.signatory)} onClick={() => act("issue")}>Issue &amp; open print view</button>}
        {canEdit && !canIssue && <button type="button" className="hub-button" disabled={Boolean(busy)} onClick={() => act("submit")}>Submit for review</button>}
      </div>
    </>}
    {busy && <p className="hub-hint" role="status">Working on your document…</p>}
    {record && !dirty && mode === "edit" && !busy && <p className="hub-hint" role="status">Saved to the hub.</p>}
  </dialog>;
}

function initialDraft(template, date) {
  return { title: template.title, date, recipient: "", address: "", from: "", note: "", signatoryId: "", values: {} };
}

export function OfficialDocuments() {
  const { roles, currentHub, user } = useAuth();
  const [cursors, setCursors] = useState([null]);
  const [version, setVersion] = useState(0);
  const after = cursors.at(-1);
  const { data, loading, error, reload } = useLoad(() => call("list", { after }), [after, version, user.uid]);
  const [entry, setEntry] = useState(null);
  const [opening, setOpening] = useState("");
  const [notice, setNotice] = useState("");
  const [openError, setOpenError] = useState("");
  const allowed = DOCUMENT_TEMPLATES.filter((template) => canUseDocumentTemplate(template, roles));
  const kinds = Object.entries(DOCUMENT_TYPES).filter(([kind]) => allowed.some((template) => template.kind === kind));
  const office = officeAccess(roles);
  const financeOnly = allowed.length === 1 && canIssueDocument(allowed[0], roles);

  async function openDocument(id) {
    setOpening(id);
    setOpenError("");
    try {
      const record = await call("get", { id });
      setEntry({ kind: record.kind, record, config: data });
    } catch (failure) {
      setOpenError(documentError(failure));
    } finally {
      setOpening("");
    }
  }

  function changed(message) {
    if (message) setNotice(message);
    setCursors([null]);
    setVersion((current) => current + 1);
  }

  return <div className="hub-print-hide">
    <PageHeader kicker={currentHub === "teacher" ? "Teachers Hub" : "Staff Hub"} title="Official documents">
      {office ? "Create school documents, review teacher submissions and print issued copies." : financeOnly ? "Prepare, issue and print school fee reminders." : "Prepare school communications and check their status after sending them to the office."}
    </PageHeader>
    <Section title="Create a document">
      <div className="official-types">
        {kinds.map(([kind, type]) => {
          const Icon = kindIcons[kind];
          return <button key={kind} type="button" className="official-type" disabled={!data || loading || Boolean(opening)} onClick={() => { setNotice(""); setEntry({ kind, config: data }); }}>
            <Icon size={24} aria-hidden="true" /><span><strong>{type.label}</strong><small>{allowed.length === 1 ? allowed[0].name : type.description}</small></span>
          </button>;
        })}
      </div>
    </Section>
    <Section title={office ? "Document register" : "My documents"} action={
      <button type="button" className="hub-button hub-button-quiet hub-button-small" disabled={loading || Boolean(opening)} onClick={() => changed()}>Refresh</button>
    }>
      {notice && <p role="status" className="hub-status">{notice}</p>}
      {openError && <p role="alert" className="hub-error">{openError}</p>}
      {loading && <Loading label="Loading documents…" />}
      {error && <><p role="alert" className="hub-error">{documentError(error)}</p><button className="hub-button hub-button-quiet" type="button" onClick={reload}>Try again</button></>}
      {data && !loading && <>
        {!data.documents.length ? <p className="hub-hint">No documents on this page.</p> : <div className="hub-table-scroll"><table className="hub-table">
          <thead><tr><th scope="col">Document</th><th scope="col">Status</th>{office && <th scope="col">Prepared by</th>}<th scope="col">Updated</th><th scope="col">Action</th></tr></thead>
          <tbody>{data.documents.map((row) => <tr key={row.id}>
            <th scope="row">{row.title || DOCUMENT_TYPES[row.kind].label}<small className="official-row-detail">{row.reference || row.recipient || DOCUMENT_TYPES[row.kind].label}</small></th>
            <td>{statusLabels[row.status]}</td>{office && <td>{row.authorName}</td>}<td>{formatDate(row.updatedAt)}</td>
            <td>{row.status === "issued" ? <Link to={printUrl(row.id)}>Open print view</Link> :
              <button type="button" className="hub-button hub-button-quiet hub-button-small" disabled={Boolean(opening)} onClick={() => openDocument(row.id)}>{opening === row.id ? "Opening…" : row.status === "submitted" && office ? "Review" : "Open"}</button>}</td>
          </tr>)}</tbody>
        </table></div>}
        {(after || data.next) && <div className="official-pagination hub-form-actions">
          <button type="button" className="hub-button hub-button-quiet" disabled={!after} onClick={() => setCursors(cursors.slice(0, -1))}>Previous page</button>
          <button type="button" className="hub-button hub-button-quiet" disabled={!data.next} onClick={() => setCursors([...cursors, data.next])}>Next page</button>
        </div>}
      </>}
    </Section>
    {entry && <Editor
      entry={entry} config={entry.config} templates={allowed.filter((template) => template.kind === entry.kind)}
      onClose={() => setEntry(null)} onChanged={changed}
    />}
  </div>;
}

export function OfficialDocumentPrint() {
  const { id } = useParams();
  const { currentHub, user } = useAuth();
  const { data, loading, error } = useLoad(() => call("get", { id }), [id, user.uid]);
  const [artReady, setArtReady] = useState(false);
  const back = currentHub === "teacher" ? "/hub/teacher/letters" : "/hub/admin/letters";
  useEffect(() => {
    if (data?.status !== "issued") return;
    setArtReady(false);
    const previousTitle = document.title;
    document.title = `${data.reference} · ${data.draft.title}`;
    let active = true;
    const art = new Image();
    art.src = data.output.jubilee ? jubileeAsset : "/assets/srss-logo.png";
    art.decode().then(() => { if (active) setArtReady(true); }, () => { if (active) setArtReady(false); });
    return () => { active = false; document.title = previousTitle; };
  }, [data]);

  if (loading) return <Loading label="Loading issued document…" />;
  if (error || data?.status !== "issued") return <><p role="alert" className="hub-error">{error ? documentError(error) : "This document has not been issued yet."}</p><Link to={back}>Back to official documents</Link></>;
  return <div className="official-print">
    <div className="hub-print-actions official-print-toolbar">
      <Link to={back}>Back to official documents</Link>
      <span>{data.reference}</span>
      <button type="button" className="hub-button" disabled={!artReady} onClick={() => window.print()}>Print / Save as PDF</button>
    </div>
    <DocumentSheet output={data.output} />
  </div>;
}
