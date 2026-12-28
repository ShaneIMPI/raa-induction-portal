# Adding the EMS (Emergency Management Services) induction video to the RA&A Site Induction Portal

**Portal:** https://ra-a-site-induction-portal.vercel.app
**Files in this handover:**

- `induction.mp4`: the narrated EMS induction video (about 9 min 20 s, 1920×1080, H.264/AAC, ~33 MB)
- `IKTVA Induction Portal QR.png`: QR code that opens `https://ra-a-site-induction-portal.vercel.app/#induction`

The video follows the IMPI IKTVA Emergency Response Plan (Rev 12, 28 December 2026) and the IKTVA27 Hazard and Risk Assessment (Rev 5).

---

## 1. Add the video file

1. Copy `induction.mp4` into the project's static folder, using this exact name:
   - Vite / plain HTML: `public/induction.mp4`
   - Next.js: `public/induction.mp4`
   - Plain static site with no `public` folder: put it next to `index.html`
2. Commit and push. Vercel redeploys automatically.
3. Check it works by opening `https://ra-a-site-induction-portal.vercel.app/induction.mp4`. The video should play in the browser.

GitHub accepts files up to 100 MB, so a 15 MB file is fine in the repo.

## 2. Put the player in the Induction section

Place this at the top of the `#induction` section, before any quiz or sign-off:

```html
<div class="induction-video">
  <video id="inductionVideo" controls playsinline preload="metadata"
         src="/induction.mp4"
         style="width:100%;max-width:960px;aspect-ratio:16/9;border-radius:10px;background:#000;display:block">
    Your browser can't play this video.
  </video>
  <p id="videoStatus" style="font-size:14px;margin-top:8px">
    Watch the whole video (about 9 minutes) before you continue. Turn your sound on.
  </p>
</div>
```

`playsinline` matters: without it, iPhones open the video full screen and some won't return to the page.

## 3. Recommended: unlock sign-off only after the video is watched

The plan requires understanding to be checked and the induction recorded (ERP Rev 12 sections 14.1 and 16.2; risk R27), so people shouldn't be able to sign before watching. Give the sign-off or quiz button the id `signOffButton` (or change the id in the script), then add:

```html
<script>
(() => {
  const v = document.getElementById('inductionVideo');
  const btn = document.getElementById('signOffButton');
  const status = document.getElementById('videoStatus');
  if (!v || !btn) return;
  let maxSeen = 0;
  btn.disabled = true;
  v.addEventListener('timeupdate', () => {
    // block skipping ahead past what has been watched
    if (v.currentTime > maxSeen + 2) v.currentTime = maxSeen;
    else maxSeen = Math.max(maxSeen, v.currentTime);
  });
  v.addEventListener('ended', () => {
    btn.disabled = false;
    status.textContent = 'Video complete. You can now continue to the questions and sign-off.';
  });
})();
</script>
```

If the register stores records, also save `videoCompletedAt` (date and time) with each person's sign-off.

## 4. Suggested check questions (for the quiz/sign-off)

1. A missile or drone alert sounds while you are in a hall. What do you do? → **Go to the nearest internal protected area. Do not go outside.**
2. When can you leave shelter? → **Only when event command or Civil Defence says it is clear.**
3. You see a metal fragment after an alert. What do you do? → **Don't touch, move or film it. Move away and report it.**
4. Where do you go when your area is evacuated? → **The assembly point your supervisor gives you (one of AP-A to AP-I, green sign with its letter).** On an air alert, nobody goes to an assembly point: shelter inside the solid halls.
5. What is the emergency number in the Eastern Province? → **911.** (Ambulance 997, Civil Defence 998, Police 999. Use only these numbers.)
6. Who do RA&A staff report hazards and concerns to? → **Their supervisor or the RA&A Safety & Security Buddy.**
7. What does an L4 Emergency alert mean? → **Follow event command instructions immediately; supervisors account for their team; no re-entry until authorised.**
8. Is the Industrial Core tent a safe place to shelter during an air alert? → **No. Move into hall H3 or H5 through the tunnels, or the nearest solid hall.**
9. What do you do if there is an attacker and no safe way out? → **Lock or block the door, silence your phone, stay out of sight, and call 911 when safe.**
10. Who are your work buddies, and what do you do if one is missing? → **The RA&A numbers either side of yours. Tell your supervisor at the assembly point; never go back inside to look.**
11. You are driving on site when an air alert sounds. What do you do? → **Stop, switch off, keep clear of the emergency road, and shelter in the nearest solid hall, not in the vehicle.**

## 5. Photo credit (required by the photo licence)

Add this line under the video (the footer is fine):

> Photo in the video (Wikimedia Commons): Ithra exterior by Ali Lajami (CC BY 2.0), cropped and captioned.

## 6. QR code

`IKTVA Induction Portal QR.png` opens the portal straight at the Induction section (`/#induction`). Before printing:

- Make sure the portal shows the Induction section when opened with `#induction` in the address.
- **If the portal moves to a different address** (a custom domain, or a new Vercel project), the QR code must be regenerated. Ask Renaldo for a new one.
- Test it with two or three phones before printing.

## 7. Still to come

- **Venue photos:** the exit and assembly-point slides currently show the standard signs. When Jaco (Dhahran Expo, from 27 Dec) and Steven (Ithra, from 2 Jan) photograph the real exits, protected areas and assembly points, Renaldo will send a new `induction.mp4`. Replace the file under the same name and redeploy. Nothing else changes.
- **Arabic version:** the portal's Arabic option is "to be added". An Arabic video can be produced as `induction-ar.mp4` and switched with the language selector.
