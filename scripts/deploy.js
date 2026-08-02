const pkg = require("hardhat");
const { ethers } = pkg;

async function main() {
  console.log("Deploying PraiseBoard...");

  const PraiseBoard = await ethers.getContractFactory("PraiseBoard");
  const praiseBoard = await PraiseBoard.deploy();

  await praiseBoard.waitForDeployment();

  const address = await praiseBoard.getAddress();
  console.log(`PraiseBoard deployed to: ${address}`);
  console.log(`\nAdd this to your .env file:`);
  console.log(`NEXT_PUBLIC_CONTRACT_ADDRESS=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
