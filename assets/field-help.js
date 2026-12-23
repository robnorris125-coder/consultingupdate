/* Optional field guidance. No calculator values or formulas are changed. */
(()=>{
const help={
'currency':'Choose the currency for all amounts you enter. Enter local prices; this tool does not convert exchange rates.',
'inc-min':'The smallest number of paying players at which the group is viable and the coach receives the base rate. Example: 5 paying players.',
'inc-max':'The maximum number of paying players you can safely coach while maintaining quality, given your courts and staffing. Example: 8 players.',
'inc-fee':'What one player pays for one complete session, not the total group income. Example: £10 per player.',
'inc-base':'The guaranteed coach pay at the minimum paid-player level. Example: £35 for a one-hour session.',
'inc-unit':'Choose whether the coach pay and rewards you enter are hourly rates or amounts for the whole session. The tool uses the session length accordingly.',
'inc-length':'The duration of one session in minutes. For a 90-minute session, enter 90.',
'inc-mode':'Choose a fixed reward for each additional paid player, or set your own stepped rewards at specific attendance levels.',
'inc-per':'Extra coach pay for each paying player above the minimum. Example: £2 extra per additional paying player.',
'inc-t1':'The first total paid-player count at which a stepped reward applies. Example: 6 total paying players, not 6 additional players.',
'inc-b1':'Total extra coach pay above the base when the first reward level is reached. Example: £2.',
'inc-t2':'The second total paid-player count that triggers the next stepped reward. Example: 7 total paying players.',
'inc-b2':'Total extra coach pay above the base at the second reward level. Example: £6, rather than adding £6 on top of reward one.',
'inc-b3':'Total extra coach pay above the base at the maximum safe group size. Example: £10 above the base.',
'health-type':'Choose the role that best describes you, so the suggested priorities reflect your circumstances.',
'health-goal':'Choose the business outcome you want to improve most. This helps rank the areas that need attention.',
'q0':'Think about spaces or time slots you could fill without adding more sessions or compromising quality. Choose the closest description of your usual practice.',
'q1':'Think about whether you record enquiries, follow up and know how many become paying customers. Choose how your process works today.',
'q2':'Consider whether you identify people who stop or do not renew, find out why, and follow up. Choose the closest answer.',
'q3':'Consider whether you know revenue, direct costs and time involved for each session or service, rather than just the total income.',
'q4':'Think about whether first-time customers know the appropriate next session, booking option or progression route.',
'q5':'Consider how consistently your own or your team’s work is reviewed against service quality, retention and commercial outcomes.',
'q6':'Think about whether day-to-day delivery and admin can continue if you are unavailable. Choose the closest answer.',
'enquiries':'Count unique people enquiring about your service in a typical month, not repeated messages from the same person. Example: 40 enquiries.',
'customers':'Of those monthly enquiries, count the people who made their first paid booking. Example: 10 of 40.',
'goal':'Choose how many of the same monthly enquiries you realistically want to become paying customers. Example: 15 of 40.',
'sale':'Average amount one paying customer spends with you each month, before costs. Example: £50 per month.',
'conv-months':'Estimate how many months a typical customer continues paying. Use your records or a reasonable assumption, such as 6 months.',
'weeks':'Number of sessions in the proposed course block. A weekly six-week course contains 6 sessions.',
'cap':'The maximum number of paid players that can safely take part in each session. Example: 8.',
'payg':'The price one drop-in player pays for a single session, which may be higher than the equivalent course rate. Example: £15.',
'typical':'Average number of paying drop-in players per session under the current pay-as-you-go arrangement. Example: 5.',
'course':'Total price one player pays for all sessions in the block. Example: £75 for six weeks, not £12.50 per session.',
'committed':'Number of players expected to commit and pay for the entire course. Example: 5 course places.',
'extra':'Expected additional paid drop-in players, on top of the committed course players, per session. Example: 1.',
'retention-period':'Choose the same review period for all your figures: month, coaching term or year.',
'retention-tool-start':'Count customers active at the beginning of the chosen period. Example: 100 existing customers.',
'retention-tool-kept':'Count only people from that original group who are still active at the end. Example: 80 of the original 100.',
'retention-tool-new':'Count new customers who joined during the period and are still active at the end. Do not include original customers. Example: 25.',
'retention-tool-spend':'Typical gross revenue per retained customer over that same review period. Example: £100 per coaching term.',
'retention-tool-target':'Of the original starting customers, how many would you like to keep next comparable period? Example: retain 90 out of 100.',
'weekly-mode':'Choose quick totals for the whole week, or enter daily figures and let the tool add them up.',
'weekly-tool-hours':'Hours you actually spent delivering paid coaching this week. Example: 20 hours.',
'weekly-tool-earned':'Total income earned from this week’s delivered coaching, whether it has been paid yet or not. Example: £700.',
'weekly-tool-received':'Amount received for those same lessons, not earlier arrears or advance payments for future lessons. Example: £600.',
'weekly-tool-admin':'Hours spent on off-court work, including admin, travel and follow-up, in the same week. Example: 4 hours.',
'weekly-tool-follow':'Number of individual people who need a client or enquiry follow-up. Example: 3.',
'client-tool-enq':'Count unique new enquiries within your selected month or coaching term. Example: 20.',
'client-tool-book':'Of those new enquiries, count the people who became paying clients. Example: 6 of 20.',
'client-tool-follow':'Of the enquiries not yet converted, count the people who still need a follow-up. Example: 5.',
'client-tool-start':'Count your original active clients at the beginning of the period. Example: 30.',
'client-tool-retained':'Count only clients from that original group who remain active at the end. Example: 25 out of 30.',
'earnings-tool-gross':'Total coaching income earned during the chosen week, before subtracting costs or tax. Example: £700.',
'earnings-tool-cost':'Direct costs of delivering the work that week, such as court hire, travel and equipment. Example: £80.',
'earnings-tool-court':'Actual on-court working hours during that week. Example: 20.',
'earnings-tool-other':'All additional unpaid work hours in that same week, including administration, preparation and travel. Example: 5.',
'shared-weeks':'How many weeks per year these groups normally operate. Example: 36 coaching weeks. You can override this for an individual session type.'
};
const daily={
hours:'Hours of coaching actually delivered that day. Example: 3 hours.',
earned:'Income earned from lessons delivered that day, even if not yet paid. Example: £105.',
received:'Payments received for those same lessons that day, not earlier arrears or advance payments. Example: £70.',
admin:'Off-court working hours on that day, such as travel, admin and follow-up. Example: 1 hour.',
follow:'Number of people needing a follow-up from that day. Example: 2.'
};
const gap={
duration:'Length of one session. Example: 1 hour or 1 hour 30 minutes.',
sessions:'Number of identical sessions of this type you run in a typical week. Example: 3 sessions.',
fee:'Price charged to one paying player for one complete session. Example: £12.50.',
capacity:'Maximum number of players that can safely and effectively join each session. Example: 8.',
attendance:'Typical number of paying players who currently attend each session of this type. Example: 5.',
target:'Your realistic target number of paying players per session. It cannot exceed capacity. Leave at Fill all places if you want to use the maximum.',
weeks:'Delivery weeks for this session type, if different from the overall programme. Leave at Use programme weeks to use the shared figure.'
};
function infoFor(el){
 const id=el.id;
 if(help[id])return help[id];
 if(id.endsWith('-currency'))return help.currency;
 if(el.dataset.dayKey)return daily[el.dataset.dayKey];
 if(el.dataset.key)return gap[el.dataset.key];
 return '';
}
function enhance(){
 for(const label of document.querySelectorAll('label[for]')){
   if(label.dataset.helpReady)continue;
   const el=document.getElementById(label.htmlFor);
   if(!el||!el.matches('input,select,textarea'))continue;
   const msg=infoFor(el);if(!msg)continue;
   label.dataset.helpReady='true';
   const row=document.createElement('div');row.className='field-help-label';
   label.before(row);row.append(label);
   const button=document.createElement('button');button.type='button';button.className='field-help-toggle';button.textContent='i';button.setAttribute('aria-label','Information: '+label.textContent.trim());button.setAttribute('aria-expanded','false');
   const panel=document.createElement('div');panel.className='field-help-panel';panel.id='field-help-'+el.id;panel.hidden=true;panel.textContent=msg;
   button.setAttribute('aria-controls',panel.id);row.append(button);row.after(panel);
   button.addEventListener('click',()=>{const opening=panel.hidden;panel.hidden=!opening;button.setAttribute('aria-expanded',String(opening));if(opening){el.setAttribute('aria-describedby',panel.id)}else if(el.getAttribute('aria-describedby')===panel.id){el.removeAttribute('aria-describedby')}});
 }
}
enhance();new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});
})();
