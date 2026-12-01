import { translations } from "./builder";

export const EN_GRACA = translations("graca", [
  ["Dissimulação", "Deft Deceiver", `
Spend 1 Hope to gain advantage on a roll to deceive someone or make them believe a lie you tell.`],
  ["Enfeitiçar", "Enrapture", `
Make a Spellcast Roll against a target within Close range. On a success, they become temporarily Enthralled. While Enthralled, the target's attention is fixed on you, narrowing their field of view and muffling every sound except your voice. Once per rest, you can mark 1 Stress to force the target to mark 1 Stress as well.`],
  ["Palavras Inspiradoras", "Inspirational Words", `
Your words are imbued with power. After a long rest, place a number of tokens equal to your Presence on this card. When you speak with an ally, you can spend a token from this card to give them one of the following benefits:
- Your ally clears 1 Stress;
- Your ally clears 1 Hit Point;
- Your ally gains 1 Hope.
When you take a long rest, any unused tokens are lost.`],
  ["Insolência", "Troublemaker", `
When you taunt or provoke a target within Far range, make a Presence Roll against them. Once per rest, on a success, roll a number of d4s equal to your Proficiency. The target must mark Stress equal to the highest result rolled.`],
  ["Não Minta para Mim", "Tell No Lies", `
Make a Spellcast Roll against a target within Very Close range. On a success, they can't lie to you while they remain within Close range, but they aren't compelled to speak. If you ask them a question and they refuse to answer, they must mark 1 Stress and the effect ends. The target is generally unaware this spell has been cast on them until it forces them to speak a truth against their will.`],
  ["Invisibilidade", "Invisibility", `
Make a Spellcast Roll (10). On a success, mark 1 Stress and make yourself or an ally within Melee range Invisible. An Invisible creature can only be seen through magical means, and attack rolls against them are made with disadvantage. Place a number of tokens on this card equal to your Spellcast trait. When the Invisible creature takes an action, spend a token from this card. After the action that spends the last token is resolved, the effect ends.
You can only keep one creature under the effect of Invisibility at a time.`],
  ["Lampejo Hipnótico", "Hypnotic Shimmer", `
Make a Spellcast Roll against all adversaries in front of you within Close range. Once per rest, on a success, you create an illusory flash of colors and lights that leaves the targets you succeed against temporarily Stunned and forces them to mark 1 Stress. While Stunned, they can't use reactions and can't take any other actions until they clear this condition.`],
  ["Espionar", "Through Your Eyes", `
Choose a target within Very Far range. You can see and hear through their eyes and ears. You can switch between using your own senses and the target's at will until you take a rest or cast another spell.`],
  ["Palavras Tranquilizantes", "Soothing Speech", `
During a short rest, when you take the time to comfort another character while using the Tend to Wounds downtime move on them, clear an additional Hit Point on that character. When you do, you also clear 2 Hit Points.`],
  ["Palavras de Discórdia", "Words of Discord", `
Whisper words of discord to an adversary within Melee range and make a Spellcast Roll (13). On a success, the target must mark 1 Stress and make an attack against another adversary instead of against you or your allies.
Once this attack is over, the target realizes what happened. The next time you cast Words of Discord on them, you take a −5 penalty to the Spellcast Roll.`],
  ["Sondar Pensamentos", "Thought Delver", `
You can peek into the minds of others. Spend 1 Hope to read the vague, surface-level thoughts of a target within Far range. Make a Spellcast Roll against the target to delve into their deeper, hidden thoughts.
If you roll with Fear, the target might, at the GM's discretion, realize that you're reading their mind.`],
  ["Jamais Esquecido", "Never Upstaged", `
When you mark 1 or more Hit Points from an attack, you can mark 1 Stress to place a number of tokens on this card equal to the number of Hit Points you marked. For each token on this card, you gain a +5 bonus to the damage roll of your next successful attack. Then clear all tokens.`],
  ["Partilhar o Fardo", "Share the Burden", `
Once per rest, take on the Stress of a willing creature within Melee range. The target describes what intimate knowledge or emotions are passed from their mind into yours. Transfer any number of their marked Stress to you, then gain 1 Hope for each Stress transferred.`],
  ["Carisma Infinito", "Endless Charisma", `
After you make a roll to gain favors, lie, or persuade, you can spend 1 Hope to reroll your Hope Die or Fear Die.`],
  ["Dom da Graça", "Grace-Touched", `
When 4 or more of the domain cards in your loadout are from the Grace domain, gain the following benefits:
- You can mark an Armor Slot instead of marking a Stress;
- When you cause a target to mark Hit Points, you can force them to mark an equal number of Stress instead.`],
  ["Enfeitiçar em Massa", "Mass Enrapture", `
Make a Spellcast Roll against all targets within Far range. Targets you succeed against become temporarily Enthralled. While a target is Enthralled, their attention is fixed on you, narrowing their field of view and muffling every sound except your voice. Mark 1 Stress to force all Enthralled targets to mark 1 Stress, ending this spell.`],
  ["Projeção Astral", "Astral Projection", `
Once per long rest, mark 1 Stress to project a copy of yourself that can appear in any place you have been before.
You can see and hear through the projection and can affect the world as if you were there in its place. A creature that investigates the projection can discern its magical origin. This effect lasts until your next rest or until your projection takes any damage.`],
  ["Imitador", "Copycat", `
Once per long rest, this card can mimic the features of another domain card of level 8 or lower in another player's loadout. Spend Hope equal to half that card's level to gain access to the feature. The copy lasts until your next rest or until the other player moves the original card to their vault.`],
  ["Mestre do Ofício", "Master of the Craft", `
Gain a permanent +2 bonus to two of your Experiences, or a permanent +3 bonus to one of them. Then place this card in your vault permanently.`],
  ["Em Dobro", "Encore", `
When an ally within Close range deals damage to an adversary, you can make a Spellcast Roll against that same target. On a success, you deal the same damage your ally dealt. If you roll with Fear, place this card in your vault.`],
  ["Notoriedade", "Notorious", `
People know who you are and what you've done, and they treat you differently because of it. When you leverage your notoriety to get what you want, you can mark 1 Stress before the roll to gain a +10 bonus to the result. Wherever you go, you get free food and drink, and the price of goods you buy is reduced by one bag of gold (to a minimum of one handful).
This card doesn't count against the 5-card domain card limit of your loadout and can't be placed in your vault.`],
]);
