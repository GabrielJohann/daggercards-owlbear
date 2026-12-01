import { translations } from "./builder";

export const EN_ESPLENDOR = translations("esplendor", [
  ["Raio Luminoso", "Bolt Beacon", `
Make a Spellcast Roll against a target within Far range. On a success, spend 1 Hope to send a bolt of radiant light at them, dealing d8+2 magic damage using your Proficiency. The target becomes temporarily Vulnerable and glows brightly until they clear this condition.`],
  ["Toque Reparador", "Mending Touch", `
You touch a creature and channel healing magic to close their wounds. When you can spend a few minutes focusing on the one you're helping, spend 2 Hope to clear 1 Hit Point or 1 Stress on the target.
Once per long rest, when you spend this healing moment learning something new about the creature or revealing something about yourself to them, you can have them clear 2 Hit Points or Stress instead of 1.`],
  ["Validação", "Reassurance", `
Once per rest, after an ally makes a roll but before its consequences take place, you can offer them words of support. When you do, your ally can reroll their dice.`],
  ["Mãos Curativas", "Healing Hands", `
Make a Spellcast Roll (13) targeting a creature within Melee range other than yourself. On a success, mark 1 Stress to clear 2 Hit Points or Stress on the target. On a failure, mark 1 Stress to clear 1 Hit Point or Stress on the target. You can't heal the same target again until your next long rest.`],
  ["Últimas Palavras", "Final Words", `
You can grant a corpse a moment of life to speak with it. Make a Spellcast Roll (13). On a success with Hope, the corpse answers up to three questions. On a success with Fear, the corpse answers one question. The corpse answers truthfully, but it can't provide information it didn't know while alive. On a failure, or once the corpse finishes answering your questions, it crumbles to dust.`],
  ["Novo Fôlego", "Second Wind", `
Once per rest, when you succeed on an attack against an adversary, you can clear 1 Hit Point or 3 Stress. On a success with Hope, you also clear 1 Hit Point and 3 Stress on an ally within Close range.`],
  ["Voz da Razão", "Voice of Reason", `
You speak with unmatched power and authority. You have advantage on rolls to calm violent situations or convince someone to follow your orders.
Additionally, you hold firmer under pressure. When all of your Stress is marked, you gain a +1 bonus to your Proficiency for damage rolls.`],
  ["Adivinhação", "Divination", `
Once per long rest, spend 3 Hope to commune with the forces beyond and ask a single question about an event, place, person, or situation in the near future that can be answered with "yes" or "no". The present fades away for a moment, and the answer appears magically before you.`],
  ["Sigilo da Vida", "Life Ward", `
Spend 3 Hope and choose an ally within Close range. They are marked with a glowing sigil of protection. When this ally would make a death move, they clear 1 Hit Point instead.
This effect ends when it saves the target from a death move, when you cast Life Ward on another target, or when you take a long rest.`],
  ["Moldar Material", "Shape Material", `
Spend 1 Hope to shape part of a natural material you're touching (such as ice, wood, or stone) to your will. The area of the material can be no larger than you. For example, you could make a crude tool or create a door.
You can only affect the material near the spot you're touching.`],
  ["Punição", "Smite", `
Once per rest, spend 3 Hope to charge your Smite. When you hit with your next weapon attack, double the result of your damage roll. Regardless of the weapon's damage type, this attack deals magic damage.`],
  ["Restauração", "Restoration", `
After a long rest, place a number of tokens equal to your Spellcast trait on this card. Touch a creature and spend any number of tokens. For each token spent, clear 2 Hit Points or Stress on the target.
You can also spend a token from this card to touch a creature and clear the Vulnerable condition from them or cure a physical or magical disease (the GM might require you to spend more tokens depending on the strength of the disease).
After a long rest, unused tokens are lost.`],
  ["Zona de Proteção", "Zone of Protection", `
Make a Spellcast Roll (16). Once per long rest, on a success, choose a point within Far range and create a visible zone of protection for all allies within Very Close range of that point. When you do, place 1d6 on this card with the 1 facing up. When an ally in the zone of protection takes damage, reduce that damage by the die's value. Then increase the die's value by one. If the die's value would exceed 6, this effect ends.`],
  ["Dom do Esplendor", "Splendor-Touched", `
When 4 or more of the domain cards in your loadout are from the Splendor domain, gain the following benefits:
- A +3 bonus to your Severe damage threshold;
- Once per long rest, when incoming damage would require you to mark Hit Points, you can instead mark an equal amount of Stress or spend an equal amount of Hope.`],
  ["Golpe Curativo", "Healing Strike", `
When you deal damage to an adversary, you can spend 2 Hope to clear 1 Hit Point on an ally within Close range.`],
  ["Aura Defensora", "Shield Aura", `
Mark 1 Stress to cast a protective aura on a target within Very Close range. When the target marks an Armor Slot, they reduce the severity of the attack by one additional threshold. If this spell causes a creature that would take damage to mark no Hit Points, the effect ends.
You can maintain Shield Aura on only one creature at a time.`],
  ["Fulgor Atordoante", "Stunning Sunlight", `
Make a Spellcast Roll to unleash sunbeams against all adversaries in front of you within Far range. On a success, spend any amount of Hope and force that many of the targets you succeeded against to make a reaction roll (14).
Targets who succeed take 3d20+3 magic damage. Targets who fail take 4d20+5 magic damage and are temporarily Stunned. While Stunned, targets can't use reactions and can't take any other actions until they clear this condition.`],
  ["Aura Esmagadora", "Overwhelming Aura", `
Make a Spellcast Roll (15) to empower your aura with magic. On a success, spend 2 Hope to make your Presence equal to your Spellcast trait until your next long rest.
While this spell is active, your adversaries must mark 1 Stress when they choose you as the target of an attack.`],
  ["Feixe de Remissão", "Salvation Beam", `
Make a Spellcast Roll (16). On a success, mark any number of Stress to target a line of allies within Far range. You can clear a number of Hit Points equal to the Stress you marked, divided among the targets however you like.`],
  ["Ressurreição", "Resurrection", `
Make a Spellcast Roll (20). On a success, restore a creature that has been dead for no more than 100 years to life with all of its faculties. Then roll 1d6. On a 5 or lower, place this card in your vault permanently.
On a failure, you can't cast Resurrection again for a week.`],
  ["Revigorar", "Invigoration", `
After you or an ally within Close range uses an ability with a limited number of uses (such as once per rest or once per session), you can spend any amount of Hope and roll that many d6s. If any die rolls a 6, the ability can be used again.`],
]);
