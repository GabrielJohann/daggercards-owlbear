import { translations } from "./builder";

/**
 * Dread domain. Translated from the Portuguese cards sent by the user; replace with the
 * original English text when available (keep the Portuguese name in the first column).
 */
export const EN_PAVOR = translations("pavor", [
  ["Golpe Decrépito", "Decrepit Strike", `
Make a Spellcast Roll against a target within Far range. On a success, the target takes d6+1 magic damage using your Proficiency, and the next time the target deals damage to an ally, that damage is halved.
If you succeed with Fear, the target instead takes d10+1 magic damage using your Proficiency.`],
  ["Véu Umbral", "Umbral Veil", `
Once per rest, when you roll with Fear, you can spend any amount of Hope to place that many tokens on this card, wrapping yourself in shadowy energy.
After an attack roll is made against you, you can spend any number of tokens to apply a −1 penalty to the attack roll for each token spent.
On your next rest, remove all tokens from this card.`],
  ["Voz do Pavor", "Voice of Dread", `
You can magically speak directly into the ears of a creature you can see. To torment it with your words, make a Spellcast Roll against it. On a success, the creature must mark a Stress and becomes temporarily Vulnerable.`],
  ["Drenar Essência", "Drain Essence", `
Make a Spellcast Roll against a target within Very Close range.
On a success, once per long rest, the target takes d20 magic damage using your Proficiency.
You clear a number of Hit Points equal to the number of Hit Points the target marked from this attack.
On a success with Fear, you gain a +1 bonus to your Proficiency for this attack.`],
  ["Retribuição Hedionda", "Hideous Retribution", `
When an ally within Close range takes damage from a target you can see, you can make a Spellcast Reaction Roll against the target.
On a success, mark 1 Stress to deal d6 magic damage using your Proficiency.`],
  ["Aterrorizar", "Terrify", `
Make a Spellcast Roll against a target within Far range.
On a success, the target marks 1d4 Stress, and you can push them back one range band (from Close to Far, from Far to Very Far, etc.).
On a success with Fear, the target becomes temporarily Vulnerable.`],
  ["Compartilhar Trauma", "Share Trauma", `
You can transfer the suffering of one creature to another.
Once per rest, mark any number of Hit Points on a willing creature within Melee range to clear the same number of Hit Points on another willing creature within the same range. You can choose yourself in place of either creature.`],
  ["Correntes da Aflição", "Chains of Affliction", `
Mark 2 Stress to temporarily chain a target within Close range.
When a Chained creature deals damage, the damage of its attack reduces the number of Hit Points marked by 1.
You can't have more than one Chained creature at a time.`],
  ["Invocar Horror", "Summon Horror", `
Make a Spellcast Roll against a target within Far range.
On a success, spend 1 Hope to summon an otherworldly creature to attack them, dealing d10 magic damage using your Proficiency.
The target must succeed on a Reaction Roll (12) to resist the horror, or mark 1d4 Stress.
After the attack, the creature dissipates.`],
  ["Golpe Funesto", "Baleful Strike", `
After making a successful attack, you can spend 2 Hope to drain the target's power.
For each Hit Point the target marked from that attack, the GM loses a Fear.`],
  ["Névoa Espectral", "Spectral Mist", `
Mark 1 Stress to summon an unnatural mist that makes you and any allies within Close range momentarily incorporeal.
While a creature is incorporeal, it can pass through solid objects and is immune to physical damage.
A creature becomes corporeal again after passing through a solid object or making an action roll. Otherwise, the effect ends at the end of the scene.`],
  ["Aparição Súbita", "Sudden Apparition", `
When you deal magic damage to a target, you can mark 1 Stress to immediately teleport into Melee range of them.
When you do, the target becomes Vulnerable until they lose one or more Hit Points.`],
  ["Fogo Sombrio", "Shadow Fire", `
Make a Spellcast Roll against all enemies within Close range.
You can spend 1 Hope for each enemy you succeed against, and they must make a Reaction Roll (14).
On a failure, they take 8d6 + Proficiency magic damage, engulfed by black flames.
On a success, they take half damage.`],
  ["Marcado pelo Pavor", "Dread-Marked", `
When 4 or more of your domain cards are from the Dread domain, you gain the following benefits:
- When you succeed with Fear, you can mark 2 Stress to prevent the GM from gaining a Fear.
- Once per rest, when you make an action roll, you can add +1 to the roll for each Fear the GM has stored.`],
  ["Muralha da Fome", "Wall of Hunger", `
When 4 or more of your domain cards are from the Dread domain, you gain the following benefits:
- When you succeed with Fear, you can mark 2 Stress to prevent the GM from gaining a Fear.
- Once per rest, when you make an action roll, you can add +1 to the roll for each Fear the GM has stored.`],
  ["Carne Profana", "Profane Flesh", `
You embody the darkness you have always had an affinity for.
While this card is in your loadout:
- Gain +1 to your damage thresholds for each Stress you have marked.
- When you roll with Fear, you can spend 2 Hope to clear an Armor Slot.`],
  ["Exército Sombrio", "Dark Army", `
Make a Spellcast Roll (14). Once per long rest, on a success, you can summon a group of demons that surround and follow you. Place 8 tokens on this card.
When you deal damage to a target within Very Close range, you can spend a token to increase the damage by +1d8. Also, when you take damage, you can spend a token to reduce it by 1d8. Each time you spend a token, a demon acts on your behalf and then disappears.
Remove all tokens from this card after your next long rest.`],
  ["Condenação", "Damnation", `
Make a Spellcast Roll against a target within Far range.
On a success, mark any amount of Stress to roll that many d20s, dealing magic damage equal to the total.
If the target is defeated as a result of this attack, all enemies within Far range mark a Stress.`],
  ["Saborear a Angústia", "Savor the Anguish", `
When an enemy within Close range marks 1 Stress or takes Severe damage, you can spend 1 Hope to clear 1 Stress or force the GM to lose 1 Fear.`],
  ["Avatar do Terror", "Avatar of Terror", `
Mark 1 Stress to transform into a creature fueled by fear.
While in this form, your damage rolls gain a +1d6 bonus for each Fear the GM has.
Also, gain 1 Hope whenever the GM uses a Fear feature against an enemy within Close range.
You must spend 1 Hope to take an action while in this form. Otherwise, you leave it.`],
  ["Invocar Tormento", "Invoke Torment", `
Targets who have marked all their Stress take double damage from your attacks.
Also, when you defeat a creature that has all its Stress marked, you clear 1 Stress.`],
]);
