import prisma from "../lib/db";

async function main() {
  // Create test client
  const client = await prisma.client.create({
    data: {
      businessName: "Focus Digital Agency",
      status: "ACTIVE",
      websiteUrl: "https://focus-digital.co",
    },
  });

  console.log("Created client:", client);

  // Create test editor
  const editor = await prisma.editor.create({
    data: {
      firstName: "Pedro",
      lastName: "Uzcategui",
      fullName: "Pedro Uzcategui",
      email: "pedro@focus-digital.co",
    },
  });

  console.log("Created editor:", editor);

  console.log("\nSeed completed successfully!");
  console.log("Client ID:", client.id);
  console.log("Editor ID:", editor.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
