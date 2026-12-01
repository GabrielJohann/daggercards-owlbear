import { translations } from "./builder";

export const EN_MEIA_NOITE = translations("meia-noite", [
  ["Chuva de Lâminas", "Rain of Blades", `
Spend 1 Hope to make a Spellcast Roll and hurl magic blades at all targets within Very Close range. Targets you succeed against take d8+2 magic damage using your Proficiency.
If a target you hit is Vulnerable, they take an extra 1d8 damage.`],
  ["Delinquente", "Pick and Pull", `
You have advantage on rolls to pick nonmagical locks, disarm nonmagical traps, or steal items from a target (whether through stealth or force).`],
  ["Disfarce Inquietante", "Uncanny Disguise", `
When you have a few minutes to prepare, you can mark 1 Stress to take on the form of any humanoid you can picture clearly in your mind. While disguised this way, you have advantage on Presence Rolls to avoid being discovered.
Place a number of tokens equal to your Spellcast trait on this card. When you take an action while disguised, spend a token. After the action that spends the last token, the effect ends.`],
  ["Espírito da Meia-noite", "Midnight Spirit", `
Spend 1 Hope to summon a humanoid-sized spirit that can move or carry things for you until your next rest.
You can also send it to attack an adversary. When you do, make a Spellcast Roll against a target within Very Far range. On a success, the spirit moves into Melee range with that target. Roll a number of d6s equal to your Spellcast trait and deal that much magic damage to the target. The spirit then dissipates. You can only have one spirit at a time.`],
  ["Sombra Traiçoeira", "Shadowbind", `
Make a Spellcast Roll against all adversaries within Very Close range. Targets you succeed against are temporarily Restrained by their own shadow where they stand.`],
  ["Estrangulamento", "Chokehold", `
When you position yourself behind a creature that's about your size, you can mark 1 Stress to choke them, making them temporarily Vulnerable.
When a creature attacks a target who is Vulnerable this way, they deal an extra 2d6 damage.`],
  ["Véu da Noite", "Veil of Night", `
Make a Spellcast Roll (13). On a success, you can create a curtain of darkness between two points within Far range. Only you can see through this darkness. You're considered Hidden to adversaries on the other side of the curtain, and you have advantage on attack rolls made through the darkness. The curtain lasts until you cast another spell.`],
  ["Glifo do Ocaso", "Glyph of Nightfall", `
Make a Spellcast Roll against a target within Very Close range. On a success, spend 1 Hope to conjure a dark glyph upon them. The glyph exposes the target's weak points, temporarily reducing their Difficulty by a value equal to your Knowledge (minimum 1).`],
  ["Mestre da Furtividade", "Stealth Expertise", `
When you roll with Fear while trying to move through a dangerous area unnoticed, you can mark 1 Stress to roll with Hope instead.
If an ally within Close range is also trying to move unnoticed and rolls with Fear, you can mark 1 Stress to change the result so they roll with Hope.`],
  ["Recuo Espectral", "Phantom Retreat", `
Spend 1 Hope to activate Phantom Retreat at the spot where you're standing. Spend another Hope at any time before your next rest to vanish from your current location and reappear at the spot where you were when you activated Phantom Retreat. After you reappear, this spell ends.`],
  ["Silêncio", "Hush", `
Make a Spellcast Roll against a target within Close range. On a success, spend 1 Hope to cast a suppressive magical effect on the target. This effect covers everything within Very Close range of the target and moves with them.
The target, and everything else in the affected area, is Silenced. While Silenced, the target can't make noise or cast spells. This condition lasts until the GM spends 1 Fear on their turn to end it, until you cast Hush again, or until you take Major damage.`],
  ["Disfarce em Massa", "Mass Disguise", `
When you have a few minutes of quiet to focus, you can mark 1 Stress to change the appearance of all willing creatures within Close range. The new forms must share a similar body structure and size, and can be of someone you've seen before or of your own creation. A creature disguised this way has advantage on Presence Rolls to avoid being discovered.
Activate a countdown (8). It ticks down as a consequence the GM chooses. When the countdown triggers, the disguise ends.`],
  ["Sussurros Sombrios", "Dark Whispers", `
You can speak telepathically with anyone you've had physical contact with. Once you've opened a channel of communication with a target, they can speak back to you the same way. Additionally, you can mark 1 Stress to make a Spellcast Roll against them. On a success, you can ask one of the following questions, which the GM must answer:
- Where are they?
- What are they doing?
- What are they afraid of?
- What do they care about most?`],
  ["Dom da Meia-noite", "Midnight-Touched", `
If 4 or more of the domain cards in your loadout are from the Midnight domain, gain the following benefits:
- Once per rest, if you have 0 Hope and the GM gains Fear, you can gain 1 Hope;
- When you succeed on an attack, you can mark 1 Stress to add the result of your Fear Die to the damage roll.`],
  ["Esvanecer", "Vanishing Dodge", `
When an attack that would deal physical damage to you misses, you can spend 1 Hope to become Hidden within an envelope of shadow and teleport to a point within Close range of the attacker. You remain Hidden until the next roll you make.`],
  ["Caçador Sombrio", "Shadowhunter", `
Your abilities are enhanced when you act from the shadows. While you're in dim light or darkness, you gain a +1 bonus to your Evasion and have advantage on attack rolls.`],
  ["Carga Mágica", "Spellcharge", `
When you take magic damage, place a number of tokens on this card equal to the number of Hit Points you marked. You can hold a number of tokens equal to your Spellcast trait.
When you succeed on an attack against a target, you can spend any number of tokens and add that many d6s to the damage roll.`],
  ["Terror Noturno", "Night Terror", `
Once per long rest, choose any targets within Very Close range. They now see you as a horrific nightmare vision. The targets must succeed on a reaction roll (16) or become temporarily Horrified. While Horrified, they're Vulnerable. Steal an amount of Fear from the GM equal to the number of Horrified targets (up to the GM's maximum Fear). Roll a number of d6s equal to the amount of Fear stolen and deal that much damage to each Horrified target. Then discard all the Fear you stole.`],
  ["Tributo do Anoitecer", "Twilight Toll", `
Choose a target within Very Far range. When you succeed on a roll that results in a damage roll against them, place a token on this card. When you deal damage to that target, spend any number of tokens to roll that many d12s and add them to the damage roll. You can only maintain Twilight Toll on one creature at a time.
When you choose a new target or take a rest, any unspent tokens are lost.`],
  ["Eclipse", "Eclipse", `
Make a Spellcast Roll (16). Once per long rest, on a success, plunge the entire area within Far range into complete darkness, where only you and your allies can see. Attack rolls against you and your allies have disadvantage within this darkness.
Additionally, when you or an ally succeeds with Hope against an adversary within this area, the target must mark 1 Stress.
This spell lasts until the GM spends 1 Fear on their turn or until you take Severe damage.`],
  ["Espectro das Trevas", "Specter of the Dark", `
Mark 1 Stress to become Incorporeal. This condition lasts until you make a roll targeting another creature. While Incorporeal, you're immune to physical damage and can float and pass through solid objects. Other creatures can still see you in this form.`],
]);
