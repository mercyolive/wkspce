const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('example.db');

db.serialize( () => {
//create a table
const sqlTable = 'CREATE TABLE IF NOT exists users(id INTEGER PRIMARY KEY,name TEXT)'
db.run(sqlTable);

//insert
const stmttemplate = 'INSERT INTO users (name) VALUES (?)';
const stmt = db.prepare(stmttemplate)
stmt.run('joseph');
stmt.run('mercy');
stmt.finalize();

//queries the database
const sqlQuery = 'SELECT id,name FROM users'
db.each(sqlQuery, (err,row) =>{
    if(err){
        throw err;
    }
    console.log(`${row.id}: ${row.name}`)
})
});

db.close();