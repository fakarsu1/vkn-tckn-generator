---
layout: default
title: "VKN / TCKN Generator & Validator"
description: "Generate and validate Turkish tax numbers (VKN, Vergi Kimlik No) and identity numbers (TCKN, TC Kimlik No) for testing. Free, runs in your browser."
---

<div class="grid">
  <section class="card">
    <h2>VKN <small>Vergi Kimlik No · 10 digits</small></h2>
    <label for="vknGenerated">Generated</label>
    <div class="row">
      <div class="field">
        <input id="vknGenerated" readonly>
        <button type="button" class="copy" data-target="vknGenerated" title="Copy" aria-label="Copy">
          <svg class="icon-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="1.5"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>
          <svg class="icon-done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>
        </button>
      </div>
      <button type="button" class="primary" id="vknGenerate">Generate</button>
    </div>
    <label for="vknValidate">Validate</label>
    <input id="vknValidate" inputmode="numeric" maxlength="10" autocomplete="off" placeholder="Enter a VKN" aria-describedby="vknResult">
    <p class="result" id="vknResult" aria-live="polite"></p>
  </section>

  <section class="card">
    <h2>TCKN <small>TC Kimlik No · 11 digits</small></h2>
    <label for="tcknGenerated">Generated</label>
    <div class="row">
      <div class="field">
        <input id="tcknGenerated" readonly>
        <button type="button" class="copy" data-target="tcknGenerated" title="Copy" aria-label="Copy">
          <svg class="icon-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="1.5"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>
          <svg class="icon-done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>
        </button>
      </div>
      <button type="button" class="primary" id="tcknGenerate">Generate</button>
    </div>
    <label for="tcknValidate">Validate</label>
    <input id="tcknValidate" inputmode="numeric" maxlength="11" autocomplete="off" placeholder="Enter a TCKN" aria-describedby="tcknResult">
    <p class="result" id="tcknResult" aria-live="polite"></p>
  </section>
</div>

<p class="note">Generated numbers are random and only pass the checksum; they do not belong to real people or companies. Everything runs in your browser, nothing is sent anywhere.</p>
