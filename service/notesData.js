const { getUsersDataQuery } = require("../dbQueries/dBQueries");

const getUsersDataService = async () => {
  try {
    const usersData = await getUsersDataQuery();
    return usersData;
  } catch (error) {
    console.log("Error while fetching response from db in Service", error);
    throw error;
  }
};

module.exports = { getUsersDataService };
