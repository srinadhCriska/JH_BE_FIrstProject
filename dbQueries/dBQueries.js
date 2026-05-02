const { db } = require("../database/dbObj");

// GET METHOD QUERY

const getUsersDataQuery = async () => {
  const dBQuery = "SELECT * FROM user_details";
  try {
    const [rows] = await db.query(dBQuery);
    console.log(rows);
    
    return rows;
  } catch (err) {
    console.log("Error in fetch dbQuery", err);
    throw err;
  }
};

// POST METHOD QUERY

const addNewNotesQuery = async (data) => {
  const { email,otp } = data;
  
  const updatedBQuery =
    "INSERT INTO user_details(otp,email) values(?,?);";

  try {
    await db.query(updatedBQuery, [otp, email]);
    return { serverResponse: true };
  } catch (err) {
    console.log("Error in update dbQuery", err);
    throw err;
  }
};



// // UPDATE QUERY

// const updateNotesQuery = async (id, description, title) => {
//   const updateQuery = "UPDATE notes SET description=?,title=? WHERE id=? ;";

//   try {
//     await db.query(updateQuery, [description, title, id]);
//     return { serverResponse: true };
//   } catch (error) {
//     console.log("Error while updating query", error);
//     throw err;
//   }
// };

module.exports = {
  getUsersDataQuery,
  addNewNotesQuery,
};
