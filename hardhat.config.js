require("@nomiclabs/hardhat-waffle")
require("dotenv").config();
/** @type import('hardhat/config').HardhatUserConfig */

const { PRIVATE_KEY, RPC_URL } = process.env;
module.exports = {
  solidity: "0.8.27",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    sepolia: {
      url: RPC_URL,
      accounts: [PRIVATE_KEY]
    }
  }
};
