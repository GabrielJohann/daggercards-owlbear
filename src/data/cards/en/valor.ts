import { translations } from "./builder";

export const EN_VALOR = translations("valor", [
  ["Armadura Corporal", "Bare Bones", `
When you don't have armor equipped, your base Armor Score is 3 + your Strength, and you use these base damage thresholds:
- Tier 1: 9/19;
- Tier 2: 11/24;
- Tier 3: 13/31;
- Tier 4: 15/38.`],
  ["Imposição", "Forceful Push", `
Attack a target within Melee range with your primary weapon. On a success, you deal damage and knock them back to a point within Close range. On a success with Hope, add 1d6 to the damage roll.
Additionally, spend 1 Hope to make them temporarily Vulnerable.`],
  ["Sou Seu Escudo", "I Am Your Shield", `
When an ally within Very Close range would take damage, you can mark 1 Stress to throw yourself in the way and become the target of the attack instead. When you take damage from this attack, you can mark any number of Armor Slots.`],
  ["Força Esmagadora", "Body Basher", `
You use your full physical strength in combat. When you succeed on an attack with a Melee-range weapon, gain a bonus to your damage roll equal to your Strength.`],
  ["Presença Corajosa", "Bold Presence", `
When you make a Presence Roll, you can spend 2 Hope to add your Strength to the roll.
Additionally, once per rest, when you would gain a condition, you can describe how your Bold Presence aids you in the situation and avoid gaining the condition.`],
  ["Inspiração Crítica", "Critical Inspiration", `
Once per rest, when you critically succeed on an attack, all allies within Very Close range can clear 1 Stress or gain 1 Hope.`],
  ["Palavras de Conforto", "Lean on Me", `
Once per long rest, you can console or inspire your allies with heartfelt words. All allies within Far range clear 2 Stress each.`],
  ["Bastião", "Support Tank", `
When an ally within Close range fails a roll, you can spend 2 Hope to let them reroll either their Hope Die or their Fear Die.`],
  ["Incitar", "Goad Them On", `
Describe how you taunt a target within Close range. Then make a Presence Roll against them. On a success, the target must mark 1 Stress, and the next time the GM spotlights them, they must target you with an attack, which they make with disadvantage.`],
  ["Armeiro", "Armorer", `
You gain a +1 bonus to your Armor Score while wearing armor.
When you choose Repair Armor as a downtime move during a rest, your allies also clear 1 Armor Slot.`],
  ["Golpe Inspirador", "Rousing Strike", `
Once per rest, when you critically succeed on an attack, you and all allies who can see or hear you can clear 1 Hit Point or 1d4 Stress.`],
  ["Altivez", "Rise Up", `
Gain a bonus to your Severe damage threshold equal to your Proficiency.
When you mark 1 or more Hit Points from an attack, clear 1 Stress.`],
  ["Inevitável", "Inevitable", `
When you fail a roll, your next roll is made with advantage.`],
  ["Desprezar Fraqueza", "Shrug It Off", `
When you would take damage, you can mark 1 Stress to reduce the severity of the damage by one threshold. When you do, roll 1d6. On a result of 3 or lower, place this card in your vault.`],
  ["Dom do Valor", "Valor-Touched", `
If 4 or more of the domain cards in your loadout are from the Valor domain, gain the following benefits:
- +1 bonus to your Armor Score;
- When you mark 1 or more Hit Points without marking an Armor Slot, clear 1 Armor Slot.`],
  ["Abalo Sísmico", "Ground Pound", `
Spend 2 Hope to strike the ground beneath you. Make a Strength Roll against all targets within Close range. Targets you succeed against are knocked back to a point within Far range and must make a reaction roll (17). Those who fail take 4d10+8 damage. Those who succeed take half damage.`],
  ["Testar os Limites", "Full Surge", `
Once per long rest, mark 3 Stress to push your body to its limits. You gain a +2 bonus to all of your character traits until your next rest.`],
  ["Líder Exemplar", "Lead by Example", `
When you deal damage to an adversary, you can mark 1 Stress and describe how you encourage your allies. The next PC to attack that adversary can clear 1 Stress or gain 1 Hope.`],
  ["Manter Posição", "Hold the Line", `
Describe the defensive stance you take and spend 1 Hope. If an adversary moves within Very Close range, they're pulled into Melee range and temporarily Restrained.
This condition lasts until you move or roll a failure with Fear, or until the GM spends 2 Fear on their turn to end it.`],
  ["Defesa Irredutível", "Unyielding Armor", `
When you would mark an Armor Slot, roll a number of d6s equal to your Proficiency. If any roll a 6, reduce the severity by one threshold without marking an Armor Slot.`],
  ["Invencível", "Unbreakable", `
When you mark your last Hit Point, instead of making a death move, you can clear 1d6 Hit Points. Then place this card in your vault.`],
]);
