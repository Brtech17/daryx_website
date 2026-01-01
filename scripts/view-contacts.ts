import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'daryx.db');

try {
  const db = new Database(dbPath);
  const rows = db.prepare('SELECT * FROM contact_submissions ORDER BY created_at DESC').all() as any[];

  if (rows.length === 0) {
    console.log('No contact submissions found.');
  } else {
    console.log(`\nFound ${rows.length} contact submission(s):\n`);
    rows.forEach((row: any, index: number) => {
      console.log(`--- Submission ${index + 1} ---`);
      console.log(`ID: ${row.id}`);
      console.log(`Name: ${row.name}`);
      console.log(`Email: ${row.email}`);
      console.log(`Subject: ${row.subject}`);
      console.log(`Message: ${row.message}`);
      console.log(`Created At: ${row.created_at}`);
      console.log('');
    });
  }

  db.close();
} catch (err) {
  console.error('Error:', err);
  process.exit(1);
}

