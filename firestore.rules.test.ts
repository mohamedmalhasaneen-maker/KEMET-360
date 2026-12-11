import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rules = fs.readFileSync('firestore.rules', 'utf8');
const blueprint = JSON.parse(fs.readFileSync('firebase-blueprint.json', 'utf8'));

test('firestore.rules includes default deny catch-all', () => {
  assert.match(rules, /match \/\{document=\*\*\}[\s\S]*allow read, write: if false;/);
});

test('firestore.rules secures every collection in firebase-blueprint.json', () => {
  assert.ok(blueprint.firestore['/users/{userId}']);
  assert.ok(blueprint.firestore['/users/{userId}/quizResults/{resultId}']);
  assert.ok(blueprint.firestore['/users/{userId}/historianChats/{chatId}']);
  assert.ok(blueprint.firestore['/leaderboard/{userId}']);

  assert.match(rules, /match \/users\/\{userId\}/);
  assert.match(rules, /match \/quizResults\/\{resultId\}/);
  assert.match(rules, /match \/historianChats\/\{chatId\}/);
  assert.match(rules, /match \/leaderboard\/\{userId\}/);
});

test('firestore.rules enforces email_verified, request.time, and affectedKeys guards', () => {
  assert.match(rules, /email_verified == true/);
  assert.match(rules, /request\.time/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly/);
  assert.match(rules, /isValidId\(/);
});

test('firestore.rules forbids public or client writes to museumTours and galleries', () => {
  assert.match(rules, /match \/museumTours\/\{tourId\}[\s\S]*allow create, update, delete: if false;/);
  assert.match(rules, /match \/galleries\/\{galleryId\}[\s\S]*allow create, update, delete: if false;/);
});
