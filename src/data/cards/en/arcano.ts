import { translations } from "./builder";

export const EN_ARCANO = translations("arcano", [
  ["Caminhar na Parede", "Wall Walk", `
Spend 1 Hope: a creature you touch can climb walls and ceilings as if it were walking on solid ground. This effect lasts until the end of the scene or until you cast Wall Walk again.`],
  ["Caos Liberto", "Unleash Chaos", `
At the start of the session, place a number of tokens equal to your Spellcast trait on this card.
Make a Spellcast Roll against a target within Far range and spend any number of tokens to channel raw energy from within yourself and unleash it against them. On a success, roll a number of d10s equal to the number of tokens you spent and deal that much magic damage to the target. Mark 1 Stress to replenish this card with tokens (up to a number equal to your Spellcast trait).
At the end of each session, unused tokens are lost.`],
  ["Proteção Rúnica", "Rune Ward", `
You have a personal talisman that can be infused with protective magic and used by you or an ally. Describe what this item is and why it matters to you. The ward's holder can spend 1 Hope to reduce incoming damage by 1d8.
If you roll an 8 on that die, the Rune Ward's power ends after reducing damage this turn. It can be recharged for free on your next rest.`],
  ["Incendiar", "Cinder Grasp", `
Make a Spellcast Roll against a target within Melee range. On a success, the target instantly bursts into flames, takes 1d20+3 magic damage, and is temporarily Burning.
When a Burning creature acts, it takes an additional 2d6 magic damage if it is still Burning at the end of its action.`],
  ["Olho Flutuante", "Floating Eye", `
Spend 1 Hope to create a small floating orb that you can move to any point within Very Far range. While this spell is active, you can see through the orb as if you were where it is. You can switch between using your own senses and the orb's as you wish. If the orb takes damage or moves out of range, the spell ends.`],
  ["Contramágica", "Counterspell", `
You can interrupt a magical effect in progress by making a reaction roll using your Spellcast trait. On a success, the effect ends, any consequences are avoided, and this card is placed in your vault.`],
  ["Voo", "Flight", `
Make a Spellcast Roll (15). On a success, place a number of tokens equal to your Agility on this card (minimum 1). When you make a roll while flying, spend a token from this card. After you finish the action that used up the last token, you land on the ground directly below you.`],
  ["Impacto Defensivo", "Preservation Blast", `
Make a Spellcast Roll against all targets within Melee range. Targets you succeed against are pushed back to any point within Far range and take d8+3 magic damage using your Spellcast trait.`],
  ["Translocação", "Blink Out", `
Make a Spellcast Roll (12). On a success, spend 1 Hope to teleport to a point you can see within Far range. If there are willing creatures within Very Close range, spend 1 additional Hope for each creature you want to bring with you.`],
  ["Corrente de Relâmpagos", "Chain Lightning", `
Mark 2 Stress to make a Spellcast Roll, unleashing chain lightning against all targets within Close range. Targets you succeed against must make a reaction roll with a Difficulty equal to the result of your Spellcast Roll. On a failure, they take 2d8+4 magic damage. Additional adversaries that weren't targeted by Chain Lightning and are within Close range of targets that took damage must also make a reaction roll. On a failure, they take 2d8+4 magic damage.
The chain continues until there are no more adversaries within range.`],
  ["Premonição", "Premonition", `
You can channel arcane energy to see visions of the future. Once per long rest, immediately after the GM presents the consequences of a roll you made, you can ignore that move and its consequences as if they never happened and make a different move instead.`],
  ["Fenda Espacial", "Rift Walker", `
Make a Spellcast Roll (15). On a success, you place an arcane mark on the ground where you currently stand. The next time you cast Rift Walker, a portal opens that grants safe passage to the exact spot where the mark was placed. The rift stays open until you close it or cast another spell.
You can drop the spell at any time to cast Rift Walker again and mark a new place.`],
  ["Telecinese", "Telekinesis", `
Make a Spellcast Roll against a target within Far range. On a success, you can use your mind to move them to any point within Far range of their starting position. You can also hurl them as an attack by making an additional Spellcast Roll against the other target of that attack. On a success, you deal d12+4 physical damage to the second target using your Proficiency. After that, the spell ends.`],
  ["Dom Arcano", "Arcana-Touched", `
When 4 or more of the domain cards in your loadout are from the Arcana domain, gain the following benefits:
- A +1 bonus to your Spellcast Rolls;
- Once per rest, you can swap the results of your Hope and Fear Dice.`],
  ["Ocultação", "Cloaking Blast", `
When you succeed on a Spellcast Roll to cast a different spell, you can spend 1 Hope to become Cloaked. While Cloaked, when an adversary moves to where they would normally see you, they can't see you as long as you're standing still. When you enter or move within an adversary's line of sight, or when you attack, you are no longer Cloaked.`],
  ["Aura de Confusão", "Confusing Aura", `
Make a Spellcast Roll (14). Once per long rest, on a success, you create an illusory layer over your body that makes it hard to tell exactly where you are. Mark any number of Stress and create a number of layers equal to the Stress you marked. When an adversary attacks you, roll a number of d6s equal to the number of layers you currently have. If any die rolls a 5 or higher, one layer of the aura is destroyed and the attack fails. If all the results are 4 or lower, you take the damage and the spell ends.`],
  ["Reflexo Arcano", "Arcane Reflection", `
When you would take magic damage, you can spend any amount of Hope and roll that many d6s. If any of those dice rolls a 6, the attack is reflected and, instead of damaging you, it damages the attacker.`],
  ["Projeção Sensorial", "Sensory Projection", `
Once per rest, make a Spellcast Roll (15). On a success, you enter a vision that lets you clearly see and hear any place you have been before, as if you were there right now. You can move freely within the vision, free from the physical limits of having a material body. This spell can't be detected by magical or mundane means. You leave the vision when you take damage or cast another spell.`],
  ["Terremoto", "Earthquake", `
Make a Spellcast Roll (16). Once per rest, on a success, all targets within Very Far range who aren't flying must make a reaction roll (18). Targets who fail take 3d10+8 physical damage and are temporarily Vulnerable. Targets who succeed take half damage.
Additionally, when you succeed on the Spellcast Roll, the ground within Very Far range becomes difficult terrain, and structures within that range might be damaged or collapse entirely.`],
  ["Ajustar Realidade", "Adjust Reality", `
When you or a willing ally makes a roll, you can spend 5 Hope to change the result to one of your choice — it must be plausible within the possibilities of the dice.`],
  ["Chuva Arcana", "Falling Sky", `
Make a Spellcast Roll against all adversaries within Far range. Mark any number of Stress to make arcane shards rain down. Targets you succeed against take 1d20+2 magic damage for each Stress marked.`],
]);
