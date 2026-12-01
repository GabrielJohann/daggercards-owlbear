import { translations } from "./builder";

export const EN_SABEDORIA = translations("sabedoria", [
  ["Rastreador Talentoso", "Gifted Tracker", `
When you're tracking a creature or group of creatures by the signs of their passage, you can spend any amount of Hope and ask the GM an equal number of the following questions:
- In which direction did they go?
- How long ago did the creature or group pass through here?
- What was the creature or group doing in this place?
- How many creatures were there?
When you encounter targets you tracked this way, you gain a +1 bonus to your Evasion against them.`],
  ["Vinha Voraz", "Vicious Entangle", `
Make a Spellcast Roll against a target within Far range. On a success, vines burst from the ground, dealing 1d8+1 physical damage and temporarily Restraining the target.
Additionally, on a success, you can spend 1 Hope to temporarily Restrain an adversary within Very Close range of the first target.`],
  ["Voz da Natureza", "Nature's Tongue", `
You speak the language of the natural world. When you want to speak to the plants and animals around you, make an Instinct Roll (12). On a success, those plants or animals give you the information they know. If you roll with Fear, the knowledge they provide might be limited or come at a cost.
Additionally, before you make a Spellcast Roll while in a natural environment, you can spend 1 Hope to gain a +2 bonus to the roll.`],
  ["Conjurar Enxame", "Conjure Swarm", `
*Tekaira Armored Beetles:* Mark 1 Stress to conjure a swarm of beetles around you. The next time you take damage, reduce its severity by one threshold. You can spend 1 Hope to keep the beetles conjured after taking damage.
*Fire Flies:* Make a Spellcast Roll against all adversaries within Close range. Spend 1 Hope to deal 2d8+3 magic damage to targets you succeed against.`],
  ["Familiar da Natureza", "Natural Familiar", `
Spend 1 Hope to summon a small nature spirit or forest familiar. The familiar stays by your side until your next rest, until you cast Natural Familiar again, or until it's targeted by an attack. If you spend an additional Hope, you can summon a flying familiar. You can communicate with it, make a Spellcast Roll to command it to perform simple tasks, and mark 1 Stress to see through its eyes.
When you deal damage to an adversary within Melee range of your familiar, add 1d6 to the damage roll.`],
  ["Projétil Corrosivo", "Corrosive Projectile", `
Make a Spellcast Roll against a target within Far range. On a success, deal d6+4 magic damage using your Proficiency. Additionally, you can mark 2 or more Stress to make them permanently Corroded. A Corroded target takes a −1 penalty to their Difficulty for every 2 Stress you spent. This condition stacks.`],
  ["Tronco Descomunal", "Towering Stalk", `
Once per rest, you can conjure a thick, twisting stalk that's easy to climb at a point within Close range. Its height can reach up to Far range.
Mark 1 Stress to use this spell as an attack. Make a Spellcast Roll against an adversary or group of adversaries within Close range. The stalk erupts, launching the targets into the air and knocking them down, dealing d8 physical damage using your Proficiency.`],
  ["Campo Curativo", "Healing Field", `
Once per long rest, you can conjure a field of healing plants around you. The entire area within Close range bursts into vibrant life and nature, allowing you and all allies in that area to clear 1 Hit Point.
Spend 2 Hope to clear 2 Hit Points instead of 1.`],
  ["Constrição Mortal", "Death Grip", `
Make a Spellcast Roll against a target within Very Close range and choose one of the following options:
- You pull the target to a point within Melee range of you, or pull yourself to a point within Melee range of them;
- You constrict the target and force them to mark 2 Stress;
- All adversaries between you and the target must succeed on a reaction roll (13) or be hit by vines and take 3d6+2 physical damage.
On a success, vines shoot from your hands, causing the chosen effect and temporarily Restraining the target.`],
  ["Fortaleza Selvagem", "Wild Fortress", `
Make a Spellcast Roll (13). On a success, spend 2 Hope to grow a dome-shaped natural barricade that you and one ally can take cover within. A creature inside the dome can't attack or be targeted by attacks. Attacks made against the dome automatically succeed. The dome has 3 Hit Points (place tokens on this card to represent them) and damage thresholds of 15/30.`],
  ["Pele de Espinhos", "Thorn Skin", `
Once per rest, spend 1 Hope to make thorns sprout all over your body. When you do, place a number of tokens equal to your Spellcast trait on this card. When you take damage, you can spend any number of tokens and roll that many d6s. Reduce the incoming damage by the total of the results. If you're within Melee range of the attacker, deal that same amount of damage to them.
After a rest, any unspent tokens are lost.`],
  ["Coletor", "Forager", `
As an additional downtime move you can choose, roll 1d6 to see what you've foraged. Work with the GM to describe the item, then add it to your inventory as a consumable. Your party can carry at most five foraged consumables at a time.
- 1. A unique food (clear 2 Stress);
- 2. A beautiful relic (gain 2 Hope);
- 3. An arcane rune (+2 to a Spellcast Roll);
- 4. A healing vial (clear 2 Hit Points);
- 5. A luck charm (reroll any die);
- 6. Choose one of the options above.`],
  ["Conjurar Montarias", "Conjured Steeds", `
Spend any amount of Hope to conjure an equal number of steeds (such as horses, camels, or elephants) that you and your allies can ride until your next long rest or until the steeds take damage. The steeds double your travel speed over land and, when in danger, let you move to a point within Far range without needing to roll. Creatures riding the steeds take a −2 penalty to attack rolls and gain a +2 bonus to damage rolls.`],
  ["Aspecto Selvagem", "Wild Surge", `
Once per long rest, mark 1 Stress to channel the nature around you and enhance yourself. Describe how your appearance changes, then place a d6 on this card with the 1 facing up.
While the Wild Surge Die is active, you add its value to every roll you make. After you add its value to a roll, increase the die's value by 1. If the die's value would exceed 6, or if you take a rest, this form ends and you must mark 1 additional Stress.`],
  ["Dom da Sabedoria", "Sage-Touched", `
If 4 or more of the domain cards in your loadout are from the Sage domain, gain the following benefits:
- While you're in a natural environment, you gain a +2 bonus to your Spellcast Rolls;
- Once per rest, you can double your Agility or Instinct when making a roll that uses that trait. You must do this before you roll the dice.`],
  ["Barreira Revigorante", "Rejuvenation Barrier", `
Make a Spellcast Roll (15). Once per long rest, on a success, create a temporary barrier of protective energy that extends to Very Close range around you. You and all allies inside the barrier when this spell is cast clear 1d4 Hit Points. While the barrier stands, you and all allies inside it have resistance to physical damage coming from outside.
When you move, the barrier moves with you.`],
  ["Espíritos da Floresta", "Forest Sprites", `
Make a Spellcast Roll (13). On a success, spend any amount of Hope to create an equal number of forest sprites. They all appear at points of your choice within Far range and provide the following benefits:
- Your allies gain a +3 bonus to attack rolls against adversaries within Melee range of a sprite;
- If an ally marks an Armor Slot while within Melee range of one of the sprites, they can mark an additional Armor Slot.
After granting a benefit or taking any damage, a sprite vanishes.`],
  ["Santuário Selvagem", "Fane of the Wilds", `
After a long rest, place a number of tokens on this card equal to the number of Sage domain cards in your loadout and vault.
When you make a Spellcast Roll, you can spend any number of tokens after the roll to gain a +1 bonus per token spent.
When you critically succeed on a Spellcast Roll for a Sage domain spell, you gain a token.
After your next long rest, any unspent tokens are lost.`],
  ["Soberania Vegetal", "Plant Dominion", `
Make a Spellcast Roll (18). Once per long rest, on a success, you reshape the natural world, changing the plant life at any point within Far range. For example, you can make trees sprout instantly, clear a path through dense vegetation, or raise a wall of roots.`],
  ["Força da Natureza", "Force of Nature", `
Mark 1 Stress to transform into a great nature spirit, gaining the following benefits:
- When you succeed on an attack or Spellcast Roll, gain a +10 bonus to the damage roll;
- When you deal enough damage to defeat a creature within Close range, you absorb them and clear 1 Armor Slot;
- You can't be Restrained.
Before you make a roll, you must spend 1 Hope. If you can't, you revert to your normal form.`],
  ["Tempestade", "Tempest", `
Choose one of the storm types below and make a Spellcast Roll against all targets within Far range. Targets you succeed against suffer its effects until the GM spends 1 Fear on their turn to end this condition.
- *Blizzard:* Deal 2d20+8 magic damage and make the targets temporarily Vulnerable.
- *Hurricane:* Deal 3d10+10 magic damage. Choose a direction for the wind to blow. Targets can't move against the wind.
- *Sandstorm:* Deal 5d6+9 magic damage. Attacks made from beyond Melee range have disadvantage.`],
]);
