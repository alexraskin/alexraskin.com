// Encrypt to / verify against the site's public key, entirely in the browser.
const root = document.querySelector(".pgp-tool");

if (root) {
  root.hidden = false;

  const $ = (sel) => root.querySelector(sel);
  const status = $(".pgp-tool__status");
  const plain = $("#pgp-plain");
  const cipher = $("#pgp-cipher");
  const signed = $("#pgp-signed");
  const copyBtn = $('[data-action="copy"]');
  const mailLink = $('[data-action="mail"]');
  const expected = root.dataset.fingerprint.replace(/\s+/g, "").toLowerCase();

  const say = (text, tone = "") => {
    status.textContent = text;
    status.dataset.tone = tone;
  };

  // Load the library and the key once, on first use.
  let ready;
  const load = () =>
    (ready ??= (async () => {
      const openpgp = await import(root.dataset.openpgp);
      const res = await fetch(root.dataset.key);
      if (!res.ok) throw new Error(`couldn't fetch the public key (${res.status})`);
      const key = await openpgp.readKey({ armoredKey: await res.text() });
      if (key.getFingerprint() !== expected) {
        throw new Error("the served key doesn't match the published fingerprint");
      }
      return { openpgp, key };
    })().catch((err) => {
      ready = undefined;
      throw err;
    }));

  const run = async (button, fn) => {
    button.disabled = true;
    try {
      await fn();
    } catch (err) {
      say(err.message || String(err), "bad");
    } finally {
      button.disabled = false;
    }
  };

  // Tabs
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    }
    say("");
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });

  const setOutput = (armored) => {
    cipher.value = armored;
    copyBtn.disabled = !armored;
    if (armored) {
      mailLink.href = `mailto:${root.dataset.mailto}?body=${encodeURIComponent(armored)}`;
      mailLink.removeAttribute("aria-disabled");
    } else {
      mailLink.removeAttribute("href");
      mailLink.setAttribute("aria-disabled", "true");
    }
  };

  plain.addEventListener("input", () => setOutput(""));

  $('[data-action="encrypt"]').addEventListener("click", (e) =>
    run(e.currentTarget, async () => {
      if (!plain.value.trim()) return say("Write a message first.", "bad");
      say("Encrypting…");
      const { openpgp, key } = await load();
      const message = await openpgp.createMessage({ text: plain.value });
      setOutput(await openpgp.encrypt({ message, encryptionKeys: key }));
      say("Encrypted. Only I can read this.", "good");
    }),
  );

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cipher.value);
      say("Copied to clipboard.", "good");
    } catch {
      cipher.select();
      say("Couldn't copy. The text is selected, so copy it yourself.", "bad");
    }
  });

  $('[data-action="verify"]').addEventListener("click", (e) =>
    run(e.currentTarget, async () => {
      const text = signed.value.trim();
      if (!text) return say("Paste a signed message first.", "bad");
      say("Verifying…");
      const { openpgp, key } = await load();
      const message = text.includes("-----BEGIN PGP SIGNED MESSAGE-----")
        ? await openpgp.readCleartextMessage({ cleartextMessage: text })
        : await openpgp.readMessage({ armoredMessage: text });
      const { signatures } = await openpgp.verify({ message, verificationKeys: key });
      if (!signatures.length) throw new Error("No signature found in that message.");
      try {
        await signatures[0].verified;
      } catch {
        throw new Error("Not valid. This wasn't signed by my key, or it was changed after signing.");
      }
      const { signature } = signatures[0];
      const when = (await signature).packets[0]?.created;
      say(`Valid signature from my key${when ? `, made ${when.toLocaleString()}` : ""}.`, "good");
    }),
  );
}
