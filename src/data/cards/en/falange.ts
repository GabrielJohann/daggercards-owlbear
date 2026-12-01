import { translations } from "./builder";

export const EN_FALANGE = translations("falange", [
  ["Intocável", "Untouchable", `
Gain a bonus to your Evasion equal to half your Agility.`],
  ["Movimento Ligeiro", "Deft Maneuvers", `
Once per rest, mark 1 Stress to move anywhere within Far range without needing an Agility Roll.
If you end this movement within Melee range of an adversary and immediately attack them, you gain a +1 bonus to the attack roll.`],
  ["Um Passo à Frente", "I See It Coming", `
When you are targeted by an attack made from beyond Melee range, you can mark 1 Stress to roll 1d4 and gain a bonus to your Evasion equal to the result against that attack.`],
  ["Aproximação Estratégica", "Strategic Approach", `
After a long rest, place a number of tokens equal to your Knowledge on this card (minimum 1). The first time you move close to an adversary and attack them, you can spend a token to choose one of the options below:
- You make the attack with advantage;
- You clear 1 Stress from an ally within Melee range of the adversary;
- You add 1d8 to your damage roll.
When you take a long rest, any unused tokens are lost.`],
  ["Ferocidade", "Ferocity", `
When you cause an adversary to mark 1 or more Hit Points, you can spend 2 Hope to increase your Evasion by the number of Hit Points they marked. This bonus lasts until after the next attack made against you.`],
  ["Resistir", "Brace", `
When you mark an Armor Slot to reduce incoming damage, you can mark 1 Stress to mark an additional Armor Slot.`],
  ["Táticas", "Tactician", `
When you Help an Ally, you can spend 1 Hope to add one of your Experiences to the roll alongside your advantage die.
When making a Tag Team Roll, you can roll a d20 as your Hope Die.`],
  ["Impulso", "Boost", `
Mark 1 Stress to use a willing ally within Close range as a boost to launch yourself into the air and perform an aerial attack against a target within Far range.
You have advantage on the attack, add 1d10 to the damage roll, and end your move within Melee range of the target.`],
  ["Redirecionar", "Redirect", `
When an attack made against you from beyond Melee range fails, roll a number of d6s equal to your Proficiency. If any die rolls a 6, you can mark 1 Stress to redirect the attack, making it deal damage to an adversary within Very Close range instead.`],
  ["Conhece Teu Inimigo", "Know Thy Enemy", `
While observing a creature, you can make an Instinct Roll against them. On a success, spend 1 Hope and ask the GM for one of the following pieces of information about them:
- Their unmarked Hit Points and Stress;
- Their Difficulty and damage thresholds;
- Their tactics and standard damage dice;
- Their features and Experiences.
Additionally, on a success, you can mark 1 Stress to make the GM lose 1 Fear.`],
  ["Golpe Pessoal", "Signature Move", `
You have a signature combat move. Describe it and give it a name. Once per rest, when you use it as part of an action, you can roll a d20 as your Hope Die. On a success, clear 1 Stress.`],
  ["Contra-Ataque Rápido", "Rapid Riposte", `
When an attack made against you from within Melee range fails, you can mark 1 Stress and seize the opportunity to deal the damage of one of your active weapons to the attacker.`],
  ["Recuperação", "Recovery", `
During a short rest, you can choose a long rest downtime move instead. You can spend 1 Hope to allow an ally to do the same.`],
  ["Dom da Falange", "Bone-Touched", `
When 4 or more of the domain cards in your loadout are from the Bone domain, gain the following benefits:
- +1 bonus to Agility;
- Once per rest, you can spend 3 Hope to cause an attack that succeeded against you to fail instead.`],
  ["Acuidade Cruel", "Cruel Precision", `
When you make a successful attack with a weapon, gain a bonus to your damage roll equal to your Finesse or Agility.`],
  ["Amontoar", "Wrangle", `
Make an Agility Roll against all targets within Close range. Spend 1 Hope to move the targets you succeed against, as well as any willing allies within Close range, to another point within Close range.`],
  ["Golpe Debilitante", "Breaking Blow", `
When you make a successful attack, you can mark 1 Stress to make the next successful attack against that same target deal an extra 2d12 damage.`],
  ["Quase Lá", "On the Brink", `
When you have 2 or fewer Hit Points unmarked, you don't take Minor damage.`],
  ["Ataque Fragmentado", "Splintering Strike", `
Spend 1 Hope and make an attack against all adversaries within your weapon's range. Once per long rest, on a success against any of these targets, roll all the damage dealt and then distribute it however you like among the targets you hit. Before dealing damage to a target, roll an additional damage die and add its result to the damage you deal to that target.`],
  ["Passo Célere", "Swift Step", `
When an attack made against you fails, clear 1 Stress. If you can't clear Stress, gain 1 Hope.`],
  ["Trajeto Mortal", "Deathrun", `
Spend 3 Hope to run across the battlefield in a straight line to a point within Far range, making an attack against all adversaries within your weapon's range along that path. Choose the order in which damage is dealt to the targets you hit. For the first target, roll your weapon damage with a +1 bonus to your Proficiency. After that, remove one die from the damage roll and deal the remaining damage to the next target. Keep removing one die for each subsequent target until you run out of damage dice or adversaries.
You can't target the same adversary more than once per attack.`],
]);
