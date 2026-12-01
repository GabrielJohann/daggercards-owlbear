import { translations } from "./builder";

export const EN_CODICE = translations("codice", [
  ["Livro de Ava", "Book of Ava", `
*Propel:* make a Spellcast Roll against a target within Melee range. On a success, they are pushed back to a point within Far range and take d10+2 magic damage using your Proficiency.
*Tava's Armor:* spend 1 Hope to give a target you can touch a +1 bonus to their Armor. This bonus lasts until the target's next rest or until you cast Tava's Armor again.
*Ice Spike:* make a Spellcast Roll (12) to summon a large spike of ice within Far range. If you use it as a weapon, make the Spellcast Roll against the target's Difficulty instead. On a success, deal d6 physical damage using your Proficiency.`],
  ["Livro de Illiat", "Book of Illiat", `
*Slumber:* make a Spellcast Roll against a target within Very Close range. On a success, they are Asleep until they take damage or until the GM spends 1 Fear on their turn to end the condition.
*Arcane Barrage:* once per rest, spend any amount of Hope to fire magical projectiles that strike a target of your choice within Close range. Roll a number of d6s equal to the Hope spent and deal that much magic damage to the target.
*Telepathy:* spend 1 Hope to open a line of mental communication with a target you can see. This connection lasts until your next rest or until you cast Telepathy again.`],
  ["Livro de Tyfar", "Book of Tyfar", `
*Wild Flame:* make a Spellcast Roll against up to three adversaries within Melee range. Flames burst from your hand. Targets you succeed against take 2d6 magic damage and must mark 1 Stress.
*Magic Hand:* you conjure a magical hand, identical to your own in strength and size, at a point within Far range.
*Mysterious Mist:* make a Spellcast Roll (13) to conjure a thick mist that settles in a stationary area within Very Close range. The fog leaves that area and everything in it heavily obscured.`],
  ["Livro de Sitil", "Book of Sitil", `
*Adjust Appearance:* you magically change your appearance and clothing to avoid being recognized.
*Parallela:* spend 2 Hope to cast this spell on yourself or an ally within Close range. The next time the target makes an attack, they can hit an additional target within range that their attack roll would succeed against. You can keep this effect active on only one creature at a time.
*Illusion:* make a Spellcast Roll (14). On a success, you create a temporary visual illusion at a point within Close range. It can be no larger than you and lasts as long as you keep looking at it. The illusion doesn't raise suspicion until an observer is within Melee range of it.`],
  ["Livro de Vagras", "Book of Vagras", `
*Arcane Door:* if there are no adversaries within Melee range, make a Spellcast Roll (13). On a success, spend 1 Hope to create a portal from where you are to another point you can see within Far range. It closes once a creature has passed through it.
*Reveal:* make a Spellcast Roll. If there is anything hidden by magic within Close range, it is revealed.
*Runic Lock:* make a Spellcast Roll (15) on an object you're touching that can close (such as a chest, padlock, box, or lock). On a success, you can lock the object so it can only be opened by creatures you designate. This spell can be broken in an hour by someone with access to magic.`],
  ["Livro de Korvax", "Book of Korvax", `
*Rune Circle:* mark 1 Stress to create a temporary magical circle beneath where you stand. All adversaries who enter or are within Melee range take 2d12+4 magic damage and are pushed back to a point within Very Close range.
*Lapse:* spend 1 Hope to force a target within Melee range to make a reaction roll (15). On a failure, they forget the last minute of conversation with you.
*Levitation:* make a Spellcast Roll to temporarily lift a target you can see into the air and move them to a point within Close range of their original position.`],
  ["Livro de Norai", "Book of Norai", `
*Mystic Tether:* make a Spellcast Roll against a target within Far range. On a success, they are temporarily Restrained and must mark 1 Stress. If you target a flying creature, this spell forces it to land and become temporarily Restrained.
*Fireball:* make a Spellcast Roll against a target within Very Far range. On a success, hurl a sphere of fire that explodes on impact with them. The target and all creatures within Very Close range of them must make a reaction roll (13). Targets who fail take d20+5 magic damage using your Proficiency. Targets who succeed take half damage.`],
  ["Livro de Escota", "Book of Exota", `
*Create Construct:* spend 1 Hope to choose a group of objects around you and create from them an animated construct that obeys basic commands. Make a Spellcast Roll to command it to act. When needed, it shares your Evasion and traits, and its attacks deal 2d10+3 physical damage. You can only maintain one construct at a time, and it falls apart when it takes any amount of damage.
*Repudiate:* you can interrupt a magical effect in progress. Make a reaction roll using your Spellcast trait. On a success, once per rest, the effect stops and any consequences are avoided.`],
  ["Livro de Grynn", "Book of Grynn", `
*Arcane Deflection:* once per long rest, spend 1 Hope to negate the damage of an attack targeting you or an ally within Very Close range.
*Wall of Flame:* make a Spellcast Roll (15). On a success, create a wall of magical fire between two points within Far range. All creatures in its path must choose a side to be on, and any creature that crosses it afterward takes 4d10+3 magic damage.
*Time Lock:* target an object within Far range. That object stops in time and space exactly where it is until your next rest. If a creature tries to move it, make a Spellcast Roll against them to maintain this spell.`],
  ["Muralha", "Manifest Wall", `
Make a Spellcast Roll (15). On a success, once per rest, spend 1 Hope to create a temporary magical wall between two points within Far range. It can be up to 15 m tall and form at any angle. Creatures or objects in its path are shunted to a side of your choice. The wall lasts until your next rest or until you cast Manifest Wall again.`],
  ["Teleporte", "Teleport", `
Once per long rest, you can instantly teleport yourself and any number of willing allies within Close range to a place you have been before. Choose one of the following options and make a Spellcast Roll (16):
- If you know the place very well, gain a +3 bonus;
- If you have visited the place fairly often, gain a +1 bonus;
- If you have not visited the place often, you gain no modifier;
- If you have visited the place only once, take a −2 penalty.
On a success, you arrive at the intended place. On a failure, you arrive somewhere other than intended. The degree of failure determines how far off you arrive.`],
  ["Banir", "Banish", `
Make a Spellcast Roll against a target within Close range. On a success, roll a number of d20s equal to your Spellcast trait. The target must make a reaction roll with a Difficulty equal to your highest result. On a success, the target marks 1 Stress but is not banished. Once per rest, on a failure, they are banished from this realm.
When the PCs roll with Fear, the Difficulty takes a −1 penalty and the target makes another reaction roll. On a success, they return from banishment.`],
  ["Sigilo da Retaliação", "Sigil of Retribution", `
Mark an adversary within Close range with a Sigil of Retribution. The GM gains 1 Fear. When the marked adversary deals damage to you or your allies, place 1d8 on this card. You can hold a number of d8s equal to your level. When you successfully attack the marked adversary, roll the dice on this card and add the total to your damage roll; then remove the dice. This effect ends when the marked adversary is defeated or when you cast Sigil of Retribution again.`],
  ["Dom do Códice", "Codex-Touched", `
When 4 or more of the domain cards in your loadout are from the Codex domain, gain the following benefits:
- You can mark 1 Stress to add your Proficiency to a Spellcast Roll;
- Once per rest, replace this card with any card in your vault without paying its Recall Cost.`],
  ["Livro de Homet", "Book of Homet", `
*Pass Through:* make a Spellcast Roll (13). Once per rest, on a success, you and all creatures touching you can pass through a wall or door within Close range. The effect ends once everyone is on the other side.
*Plane Gate:* make a Spellcast Roll (14). Once per long rest, on a success, open a gateway to a location you have visited in another dimension or plane of existence. This gateway lasts until your next rest.`],
  ["Livro de Vyola", "Book of Vyola", `
*Shared Clarity:* once per long rest, spend 1 Hope to choose two willing creatures. When one of them would mark Stress, they can choose which of the two marks it. This spell lasts until the targets' next rest.
*Memory Delve:* make a Spellcast Roll against a target within Far range. On a success, peer into the target's mind and ask the GM a question. The GM describes any of the target's memories related to the answer.`],
  ["Refúgio Seguro", "Safe Haven", `
When you have a few minutes of calm to focus, you can spend 2 Hope to summon your Safe Haven: a large interdimensional shelter where you and your allies can stay. When you do, a magical door appears somewhere within Close range. Only creatures you designate can enter. Once inside, you can make the entrance invisible. Anyone inside the haven can leave whenever they want. After you leave, the entrance door must be summoned again.
When you take a rest in your Safe Haven, you can choose an additional downtime move.`],
  ["Livro de Ronin", "Book of Ronin", `
*Eternal Enervation:* once per long rest, make a Spellcast Roll against a target within Close range. On a success, they become permanently Vulnerable. The target can't recover from this condition by any means.
*Transform:* make a Spellcast Roll (15). On a success, transform into an inanimate object no larger than twice your normal size. You remain in this form until you take damage.`],
  ["Onda Desintegradora", "Disintegration Wave", `
Make a Spellcast Roll (18). Once per long rest, on a success, the GM tells you which adversaries within Far range have a Difficulty of 18 or lower. Mark 1 Stress for each target you want to hit with this spell. The target dies and can't be brought back to life by any means.`],
  ["Livro de Yarrow", "Book of Yarrow", `
*Magic Immunity:* spend 5 Hope to become immune to magic damage until your next rest.
*Timejammer:* make a Spellcast Roll (18). On a success, time temporarily slows to a halt for everyone within Far range except you. It returns to normal the next time you make a roll that targets another creature.`],
  ["União Transcendental", "Transcendent Union", `
Once per long rest, spend 5 Hope to cast this spell on two or more willing creatures. Until your next rest, when a creature connected by this union would mark Hit Points or Stress, the connected creatures can choose which of them marks it.`],
]);
