import prisma from "../lib/db";

async function main() {
  // Get the first client and editor
  const client = await prisma.client.findFirst();
  const editor = await prisma.editor.findFirst();

  if (!client || !editor) {
    console.error("No client or editor found. Run seed first.");
    return;
  }

  console.log("Using client:", client.id);
  console.log("Using editor:", editor.id);

  // Try to create a publication
  const publication = await prisma.publication.create({
    data: {
      clientId: client.id,
      editorId: editor.id,
      targetKeyword: "Test Keyword",
      pageType: "LOCATION",
      coreOffer: "Test Core Offer",
    },
  });

  console.log("Publication created:", publication);
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
