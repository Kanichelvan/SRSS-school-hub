import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aboutJourney, aboutAnchorDestination } from '../src/data/aboutNetwork.js';
import { REDIRECTS, resolvePath, breadcrumbs } from '../src/data/siteMap.js';

test('the About journey leads to five distinct pages with About breadcrumbs and school editing',()=>{
 assert.equal(aboutJourney.length,5);
 const pages=new Set();
 for(const item of aboutJourney){
  const {entry}=resolvePath(item.path);
  assert.equal(entry.status,'page',item.path);
  assert.equal(entry.editable,'append',item.path);
  assert.equal(breadcrumbs(entry).at(-2).path,'/about');
  pages.add(entry.page);
 }
 assert.equal(pages.size,5);
});

test('old About bookmarks follow content to its new v3.0 page',()=>{
 for(const [hash,destination] of Object.entries({'#mission':'/about/vision-mission#mission','#principal-welcome':'/about/voices#principal-welcome','#values':'/about/sai-educare#values','#campus':'/school-life/campus','#school-profile':'/about#at-a-glance'})){
  assert.equal(aboutAnchorDestination('/about',hash),destination);
  assert.notEqual(resolvePath(destination.split('#')[0]).entry.page,'notFound');
 }
 assert.equal(aboutAnchorDestination('/about/our-people','#principal'),'/about/voices#principal-welcome');
 assert.equal(aboutAnchorDestination('/about','#explore-about'),null);
 assert.equal(aboutAnchorDestination('/learning','#values'),null);
});

test('Why SRSS redirects cleanly to Admissions, mirrored by Hosting',()=>{
 assert.equal(REDIRECTS['/join/why-srss'],'/admissions');
 assert.equal(REDIRECTS['/about/why-srss'],'/admissions');
 const {hosting}=JSON.parse(readFileSync(new URL('../firebase.json',import.meta.url)));
 for(const config of Array.isArray(hosting)?hosting:[hosting]) {
  assert.ok(config.redirects.some(r=>r.source==='/join/why-srss'&&r.destination==='/admissions'&&r.type===301));
  assert.ok(config.redirects.some(r=>r.source==='/about/why-srss'&&r.destination==='/admissions'&&r.type===301));
 }
});

test('old Educare subpage bookmarks follow the consolidated Sai Educare page',()=>{
 assert.equal(aboutAnchorDestination('/about/sathya-sai-education','#three-hs'),'/about/sai-educare#whole-child');
 assert.equal(aboutAnchorDestination('/about/sathya-sai-education','#five-values'),'/about/sai-educare#values');
 assert.equal(aboutAnchorDestination('/about/sathya-sai-education','#integral-education'),'/about/sai-educare#integral');
 assert.equal(aboutAnchorDestination('/about/sathya-sai-education','#inspiration'),null);
});
