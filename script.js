(()=>{
  const modal=document.getElementById('contactModal');
  if(!modal)return;
  const card=modal.querySelector('.modal-card');
  if(!card)return;
  card.className='modal-card brief-modal';
  card.innerHTML=`
    <button class="modal-close" type="button" data-close-contact aria-label="Close">×</button>
    <aside class="brief-intro">
      <div class="brief-code">WAWEJ / PROJECT REQUEST</div>
      <div class="brief-orb" aria-hidden="true"></div>
      <div class="kicker">PROJECT BRIEF</div>
      <h2 id="modalTitle">Let’s build something worth remembering.</h2>
      <p class="brief-lead">Send the essentials. We’ll receive the brief directly and reply with the clearest next step.</p>
      <div class="brief-meta">
        <div><span>01</span><b data-custom="m1">Short brief</b></div>
        <div><span>02</span><b data-custom="m2">Direct to Wawej</b></div>
        <div><span>03</span><b data-custom="m3">Fast reply</b></div>
      </div>
    </aside>
    <form id="briefForm" class="brief-form">
      <div class="brief-form-top"><span class="brief-signal"></span><span data-custom="private">Private project request</span></div>
      <div class="brief-fields">
        <label><span data-custom="name">Your name</span><input required minlength="2" maxlength="80" name="name" autocomplete="name" placeholder="Nodir" /></label>
        <label><span data-custom="project">Project / company</span><input required minlength="2" maxlength="100" name="project" placeholder="Project name" /></label>
        <label><span data-custom="contact">Telegram / contact</span><input maxlength="120" name="contact" placeholder="@username or email" /></label>
        <label><span data-custom="type">What do you need?</span><select name="type"><option value="Website" data-custom-option="typeWebsite">Website</option><option value="E-commerce website" data-custom-option="typeShop">E-commerce website</option><option value="Product design" data-custom-option="typeProduct">Product design</option><option value="Development" data-custom-option="typeDevelopment">Development</option><option value="AI automation" data-custom-option="typeAI">AI automation</option><option value="Brand + website" data-custom-option="typeBrand">Brand + website</option></select></label>
        <label><span data-custom="market">Where is your business based?</span><select name="market" required><option value="" data-custom-option="marketPrompt">Select a market</option><option value="United Kingdom" data-custom-option="marketUK">United Kingdom (GBP)</option><option value="Uzbekistan" data-custom-option="marketUZ">Uzbekistan (UZS)</option><option value="Other" data-custom-option="marketOther">Other</option></select></label>
        <label><span data-custom="budget">Estimated budget (optional)</span><input name="budget" maxlength="80" placeholder="Add an amount and currency" /></label>
        <label><span data-custom="timeline">Preferred timeline (optional)</span><select name="timeline"><option value="" data-custom-option="timelinePrompt">Not decided</option><option value="As soon as possible" data-custom-option="timelineASAP">As soon as possible</option><option value="Within 1 month" data-custom-option="timelineMonth">Within 1 month</option><option value="1–3 months" data-custom-option="timelineQuarter">1–3 months</option><option value="Just exploring" data-custom-option="timelineExplore">Just exploring</option></select></label>
        <label><span data-custom="currentSite">Current website (optional)</span><input name="currentSite" maxlength="200" placeholder="https://example.com" /></label>
        <label class="brief-details"><span data-custom="details">A few details</span><textarea required minlength="8" maxlength="1800" name="details" rows="5" placeholder="What are you building?"></textarea></label>
        <label class="brief-hp" aria-hidden="true"><span>Website</span><input name="website" tabindex="-1" autocomplete="off" /></label>
      </div>
      <button class="brief-submit" id="briefSubmit" type="submit"><span class="brief-submit-label" data-custom="send">Send project brief</span><span class="brief-submit-icon">↗</span></button>
      <p class="form-note" id="formNote" data-custom="note" aria-live="polite">Your request can be delivered straight to Wawej through Telegram.</p>
    </form>`;

  const form=card.querySelector('#briefForm');
  const note=card.querySelector('#formNote');
  const btn=card.querySelector('#briefSubmit');
  const label=card.querySelector('.brief-submit-label');

  const copy={
    en:{title:'Let’s build something worth remembering.',lead:'Send the essentials. We’ll receive the brief directly and reply with the clearest next step.',m1:'Short brief',m2:'Direct to Wawej',m3:'Fast reply',private:'Private project request',name:'Your name',project:'Project / company',contact:'Telegram / contact',type:'What do you need?',market:'Where is your business based?',budget:'Estimated budget (optional)',timeline:'Preferred timeline (optional)',currentSite:'Current website (optional)',marketPrompt:'Select a market',marketUK:'United Kingdom (GBP)',marketUZ:'Uzbekistan (UZS)',marketOther:'Other',timelinePrompt:'Not decided',timelineASAP:'As soon as possible',timelineMonth:'Within 1 month',timelineQuarter:'1–3 months',timelineExplore:'Just exploring',typeWebsite:'Website',typeShop:'E-commerce website',typeProduct:'Product design',typeDevelopment:'Development',typeAI:'AI automation',typeBrand:'Brand + website',budgetPh:'Add an amount and currency',sitePh:'https://example.com',details:'A few details',send:'Send project brief',note:'Your request will be sent directly to Wawej through Telegram.',ph:'What are you building?'},
    uz:{title:'Esda qoladigan loyiha yaratamiz.',lead:'Asosiy ma’lumotlarni yuboring. Brief to‘g‘ridan-to‘g‘ri bizga keladi va keyingi qadam bilan javob beramiz.',m1:'Qisqa brief',m2:'Bevosita Wawejga',m3:'Tez javob',private:'Maxfiy loyiha so‘rovi',name:'Ismingiz',project:'Loyiha / kompaniya',contact:'Telegram / aloqa',type:'Nima kerak?',market:'Biznesingiz qayerda joylashgan?',budget:'Taxminiy budjet (ixtiyoriy)',timeline:'Istalgan muddat (ixtiyoriy)',currentSite:'Hozirgi saytingiz (ixtiyoriy)',marketPrompt:'Bozorni tanlang',marketUK:'Buyuk Britaniya (GBP)',marketUZ:'O‘zbekiston (UZS)',marketOther:'Boshqa',timelinePrompt:'Hali belgilanmagan',timelineASAP:'Imkon qadar tez',timelineMonth:'1 oy ichida',timelineQuarter:'1–3 oy',timelineExplore:'Hozircha o‘rganayapman',typeWebsite:'Veb-sayt',typeShop:'Onlayn do‘kon',typeProduct:'Product dizayn',typeDevelopment:'Dasturlash',typeAI:'AI avtomatlashtirish',typeBrand:'Brend + sayt',budgetPh:'Summa va valyutani kiriting',sitePh:'https://example.com',details:'Qisqacha ma’lumot',send:'Loyiha briefini yuborish',note:'So‘rovingiz Wawej Telegramiga to‘g‘ridan-to‘g‘ri yuboriladi.',ph:'Loyihangiz haqida qisqacha yozing…'}
  };
  const currentLang=()=>document.getElementById('langBtn')?.textContent.trim()==='EN'?'uz':'en';
  const sync=()=>{const c=copy[currentLang()];card.querySelector('#modalTitle').textContent=c.title;card.querySelector('.brief-lead').textContent=c.lead;card.querySelectorAll('[data-custom]').forEach(el=>{const k=el.dataset.custom;if(c[k])el.textContent=c[k]});card.querySelectorAll('[data-custom-option]').forEach(el=>{const k=el.dataset.customOption;if(c[k])el.textContent=c[k]});card.querySelector('textarea').placeholder=c.ph;const budget=card.querySelector('[name=budget]');if(budget)budget.placeholder=c.budgetPh;const site=card.querySelector('[name=currentSite]');if(site)site.placeholder=c.sitePh;};

  form.addEventListener('submit',async e=>{
    e.preventDefault();e.stopImmediatePropagation();
    const f=new FormData(form),lang=currentLang();
    const payload={name:String(f.get('name')||'').trim(),project:String(f.get('project')||'').trim(),contact:String(f.get('contact')||'').trim(),type:String(f.get('type')||'').trim(),market:String(f.get('market')||'').trim(),budget:String(f.get('budget')||'').trim(),timeline:String(f.get('timeline')||'').trim(),currentSite:String(f.get('currentSite')||'').trim(),details:String(f.get('details')||'').trim(),website:String(f.get('website')||'').trim()};
    const original=label.textContent;note.classList.remove('success','error');btn.disabled=true;label.textContent=lang==='uz'?'Yuborilmoqda…':'Sending…';
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),10000);
    try{
      const r=await fetch('/api/contact',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        credentials:'same-origin',
        body:JSON.stringify(payload),
        signal:controller.signal
      });
      const data=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(data.error||'send_failed');
      note.textContent=lang==='uz'?'Yuborildi. Brief Wawej Telegramiga yetib bordi.':'Sent. Your brief reached Wawej on Telegram.';
      note.classList.add('success');
      form.reset();
    }catch(err){
      const code=err?.name==='AbortError'?'timeout':err?.message;
      const messages={
        telegram_not_configured:{uz:'Telegram ulanishi Vercel’da hali sozlanmagan.',en:'Telegram is not configured in Vercel yet.'},
        missing_fields:{uz:'Majburiy maydonlarni to‘ldiring.',en:'Please complete the required fields.'},
        too_many_requests:{uz:'Juda ko‘p so‘rov yuborildi. Birozdan keyin qayta urinib ko‘ring.',en:'Too many requests. Please try again a little later.'},
        invalid_fields:{uz:'Ma’lumotlarni to‘liqroq kiriting.',en:'Please provide a little more detail.'},
        invalid_type:{uz:'Xizmat turi noto‘g‘ri. Qayta tanlang.',en:'Please select a valid service type.'},
        forbidden:{uz:'Bu so‘rov xavfsizlik tekshiruvidan o‘tmadi.',en:'This request did not pass the security check.'},
        timeout:{uz:'Server javobi kechikdi. Qayta urinib ko‘ring.',en:'The server took too long to respond. Please try again.'}
      };
      note.textContent=messages[code]?.[lang]||(lang==='uz'?'Yuborishda xatolik bo‘ldi. Qayta urinib ko‘ring.':'Could not send the brief. Please try again.');
      note.classList.add('error');
    }finally{
      clearTimeout(timeout);
      btn.disabled=false;
      label.textContent=original;
    }
  },true);

  const legacy=document.createElement('script');legacy.src='base-script.js?v=1';legacy.onload=()=>{sync();const lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',()=>setTimeout(sync,0));};document.body.appendChild(legacy);
})();
