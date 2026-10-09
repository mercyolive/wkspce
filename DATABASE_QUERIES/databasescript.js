const sqlite3 = require('sqlite3');

let database = new sqlite3.Database("Chinook_Sqlite.sqlite", function(error) {
    if (error) {
        console.log(`Failed to connect to Chinook database: ${error.message}`);
    } else {
        console.log("Connected to Chinook database.");
    };
    database.all("SELECT * FROM Album WHERE Title LIKE '%One%'",function(error,rows){
    if(error){
        console.log(error.message)
    }else{
        console.log(`retrieved ${rows.length} from the table`);
        rows.forEach(row =>{
           console.log (`${row.AlbumId} - ${row.Title}`)
        })
    }
})
});
//each
database.each("SELECT TrackId,Name,Composer FROM Track",function(error,rows){
    if(error){
        console.log(`count not reteive ${error.message}`)
    }else{
       // console.log(`details: ${rows.TrackId},${rows.Composer},${rows.Name}`)
    }
});
//get method
database.get("SELECT * FROM Track WHERE Name LIKE '%Tree%'",function(error,rows){
    if(error){
        console.log(`count not reteive ${error.message}`)
    }else if(rows === undefined){
         console.log("could not find")
    }else{
 console.log(`Tree details: ${rows.TrackId}is ${rows.Name} by ${rows.Composer}`)
    }
});
database.run("INSERT INTO Artist VALUES (276,'Mercy')",function(err){
 if(err){
        console.log(`not inserted ${err.message}`)
    }else{
        console.log("added succesfully")
    }
});
//multiple rows
database.run("INSERT INTO Album VALUES (348, 'Whispering Jack', 276), (349, 'Age of Reason', 276)", function(error){
 if(error) {
        console.log(`Failed to add rows to Album table: ${error.message}`);
    } else {
        console.log("Successfully added Rows to Album table.");
    }
});
database.run("INSERT INTO Album VALUES (350, 'Love Goes', 277)", function (error) {
    if (error) {
        console.log(`Failed to add row to Album table: ${error.message}`);
    } else {
        console.log("Successfully added row to Album table.");
    }
});
//update
database.run("UPDATE Album SET Title = 'Chain Reaction', ArtistId = 276 WHERE AlbumId = 350", function (error) {
    if (error) {
        console.log(`Failed to update rows in Album table: ${error.message}`);
    } else {
        console.log("Successfully updated rows in Album table.");
    }
});
//EXISTING
database.run("UPDATE Album SET AlbumId = 1 WHERE AlbumId = 350", function (error) {
    if (error) {
        console.log(`Failed to update rows in Album table: ${error.message}`);
    } else {
        console.log("Successfully updated rows in Album table.");
    }
});
database.close();
