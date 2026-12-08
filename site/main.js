const status = document.getElementById("status");
const proofJson = document.getElementById("proof-json");

async function loadProof() {
  try {
    const response = await fetch("./proof-result.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    proofJson.textContent = JSON.stringify(data, null, 2);

    if (data.mode === "live" && data.listMatch === true) {
      status.innerHTML = `<span class="ok">Live proof verified.</span> Uploaded key <code>${data.objectKey}</code> was listed and read back.`;
      return;
    }

    status.innerHTML =
      '<span class="warn">Dry-run proof loaded.</span> Run the Pages workflow to execute a real Neon upload/list/read proof.';
  } catch (error) {
    status.innerHTML = `<span class="warn">Proof data unavailable.</span> ${error.message}`;
    proofJson.textContent = "{}";
  }
}

loadProof();
