import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Protect your likeness</h1>
      <p>Fake giveaways and scam DMs use creators' faces. Check regularly where yours is used.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Keep screenshots and links when you file a report.</small></p>
    </main>
  );
}
