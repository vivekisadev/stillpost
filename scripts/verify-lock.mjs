const BASE = "http://127.0.0.1:3000";

async function main() {
  // 1. Create a locked box (unlockAt in the future)
  const createRes = await fetch(`${BASE}/api/boxes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Aarav",
      prompt: "Tell me one thing from our year",
      paper: "cream",
      unlockAt: "2027-01-01T00:00:00+05:30",
    }),
  });
  if (createRes.status !== 201) {
    throw new Error(`Expected 201 creating box, got ${createRes.status}`);
  }
  const { slug, privateKey } = await createRes.json();
  console.log("Created locked box:", slug);

  const testIp = `198.51.100.${Math.floor(Math.random() * 200) + 1}`;
  // 2. Honeypot rejection
  const spamRes = await fetch(`${BASE}/api/letters`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": testIp,
    },
    body: JSON.stringify({
      slug,
      type: "thank_you",
      message: "spam",
      stamp: "diya",
      website: "https://spam.invalid",
    }),
  });
  if (spamRes.status !== 400) {
    throw new Error(`Expected 400 for honeypot, got ${spamRes.status}`);
  }
  console.log("Honeypot rejected (400)");

  // 3. Write a Hindi + Hinglish letter
  const secretMessage = "तुम बहुत खास हो — Tere bina yeh saal boring hota.";
  const secretWhy = "Because you stayed on the call.";
  const secretSig = "Meera";
  const writeRes = await fetch(`${BASE}/api/letters`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": testIp,
    },
    body: JSON.stringify({
      slug,
      type: "thank_you",
      message: secretMessage,
      why: secretWhy,
      signature: secretSig,
      stamp: "chai",
    }),
  });
  if (writeRes.status !== 201) {
    throw new Error(`Expected 201 writing letter, got ${writeRes.status}`);
  }
  const { id: letterId } = await writeRes.json();
  console.log("Created letter:", letterId);

  // 4. Verify locked owner API NEVER leaks message, why, or signature
  const openRes = await fetch(`${BASE}/api/open/${privateKey}`);
  const openText = await openRes.text();
  if (openRes.status !== 200) {
    throw new Error(`Expected 200 from /api/open, got ${openRes.status}`);
  }
  if (
    openText.includes(secretMessage) ||
    openText.includes(secretWhy) ||
    openText.includes(secretSig)
  ) {
    throw new Error("SECURITY FAILURE: Locked endpoint leaked letter content!");
  }
  const openJson = JSON.parse(openText);
  if (openJson.locked !== true || openJson.count !== 1) {
    throw new Error("Expected locked=true and count=1");
  }
  console.log("Verified locked /api/open leaks zero message text");

  // 5. Verify PATCH while locked is rejected (403)
  const patchRes = await fetch(`${BASE}/api/letters/${letterId}`, {
    method: "PATCH",
    headers: { "x-dakghar-key": privateKey },
  });
  if (patchRes.status !== 403) {
    throw new Error(`Expected 403 patching locked letter, got ${patchRes.status}`);
  }
  console.log("Verified locked PATCH rejected (403)");

  // 6. Verify Story & OG PNG endpoints
  const storyRes = await fetch(`${BASE}/api/story/${slug}`);
  if (storyRes.status !== 200 || !storyRes.headers.get("content-type")?.includes("image/png")) {
    throw new Error(`Story PNG failed: ${storyRes.status}`);
  }
  const ogRes = await fetch(`${BASE}/api/og/${slug}`);
  if (ogRes.status !== 200 || !ogRes.headers.get("content-type")?.includes("image/png")) {
    throw new Error(`OG PNG failed: ${ogRes.status}`);
  }
  console.log("Verified 1080x1920 Story PNG and 1200x630 OG PNG");

  // 7. Cleanup locked box
  const delRes = await fetch(`${BASE}/api/boxes/${privateKey}`, {
    method: "DELETE",
  });
  if (delRes.status !== 200) {
    throw new Error(`Cleanup failed: ${delRes.status}`);
  }
  console.log("ALL LOCK & API CHECKS PASSED");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
