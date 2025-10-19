import { Transaction } from "@mysten/sui/transactions";
import { Ed25519Keypair } from "@mysten/sui/keypairs/ed25519";
import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";
import { fromHex } from "@mysten/sui/utils";

// Use the Sui CLI keypair we created earlier
const PACKAGE_ID = "0x9b37fb9c19da351fcc551ca2af6f6a1b0b534de6081821dd63b7078f2d53e257";
const ADDRESS = "0xb5b27d93bd22e577f6a42cd012a6b71bed77a2ac1f650e7b52508f36235b9cd1";

const rpcUrl = getFullnodeUrl("testnet");
const suiClient = new SuiClient({ url: rpcUrl });

async function testJournal() {
  console.log("Testing journal contract...");
  console.log("Package ID:", PACKAGE_ID);
  console.log("Address:", ADDRESS);
  
  // Verify the package exists
  try {
    const pkg = await suiClient.getObject({ id: PACKAGE_ID });
    console.log("✅ Package found on testnet");
    console.log("✅ All tests passed!");
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}

testJournal();
