/* Recovery activities opened by Start Now on the Home card.
   Start Now shows a picker of 11 short activities. Each one is a guided worksheet (3-4 steps, under 5 minutes)
   that saves to the Notebook (S.notebook), can be edited or repeated, and keeps a draft if the user leaves midway.
   Text the user writes or picks is shown in green. The first save each day counts as the day's activity. */
'use strict';
(function () {
  const L5 = ['Mild', 'Noticeable', 'Strong', 'Very strong', 'Intense'];
  const FEEL = ['Stress', 'Anger', 'Sadness', 'Anxiety', 'Loneliness', 'Boredom', 'Pain', 'Tiredness'];
  const DOING = ['Ride the wave (urge surfing)', 'Square breathing', 'Call or text someone', 'Go for a walk', 'Drink water or tea', 'Keep my hands busy', 'Change rooms'];
  const STRAT = ['Pause and breathe', 'Get involved in a distracting activity', 'Talk it through', 'Urge surf', 'Challenge your thoughts', 'Something else'];
  const nowStr = () => fmtD(today());
  const T = (k, q, ph, o = {}) => ({ k, type: 'text', q, ph, ...o });
  const C = (k, q, opts, o = {}) => ({ k, type: 'chips', q, opts, ...o });
  const SC = (k, q, labels) => ({ k, type: 'scale', q, labels: labels || L5 });
  const R = (k, q, max, lo, hi, min = 0) => ({ k, type: 'rng', q, max, min: min, lo, hi });          // slider
  const G = (phases, rounds, note, o = {}) => ({ type: 'guide', phases, rounds, note, ...o });
  const I = html => ({ type: 'info', html });                                                         // reading block
  const RS = html => ({ type: 'res', html });                                                         // resource card (pink)
  const LK = (links, label) => ({ type: 'link', links, label });                                      // links to lessons / activities (yellow)
  const step = (t, d, fields, info) => ({ t, d, fields, info });
  const L_ = { sb: ['a:square-breathing', 'Square Breathing'], da: ['a:distract', 'My Distracting Activities'], ss: ['a:support', 'Reaching for Social Support'], us: ['a:urge-surfing', 'Ride the Wave with Urge Surfing'], gb: ['a:good-bad', 'Remembering the Good and the Bad'], cp: ['a:craving-plan', 'Make a Craving Plan'], tr: ['a:triggers', 'What Are My Triggers?'], tt: ['a:track', 'Track My Triggers'] };

  const ACTS = [
    { id: 'craving-plan', custom: 'plan', t: 'Make a Craving Plan', ic: 'target', mins: 4, intro: 'Cravings can come when you least expect them, so it is a good idea to be prepared. Name your plan, pick two or three coping strategies, and say how you will put them into practice. Your plan is saved in the Notebook, and you can update it or make a new one any time.',
      steps: [
        step('Name my plan', 'Give it a name you will recognise.', [T('name', 'Name for my Dealing with Craving Plan', 'e.g. My evening plan', { rows: 1 }), I('<b>Coping strategies to choose from</b><ul><li>Pause and breathe</li><li>Get involved in a distracting activity</li><li>Talk it through</li><li>Urge surf</li><li>Challenge your thoughts</li></ul><p>Want to try one first?</p>'), LK([L_.sb, L_.da, L_.ss, L_.us, L_.gb])]),
        step('Coping activity #1', 'Pick a strategy and say how you will do it.', [C('c1', 'Coping activity #1', STRAT, { single: true }), T('n1', 'What do I need to do to make this happen?', 'Where will I do it? Is it available wherever I am? Do I need to prepare anything?')]),
        step('Coping activity #2', 'A second option gives you a back-up.', [C('c2', 'Coping activity #2', STRAT, { single: true }), T('n2', 'What do I need to do to make this happen?', 'Where will I do it? Is it available wherever I am? Do I need to prepare anything?')]),
        step('Coping activity #3', 'Optional, but a third is a good idea.', [C('c3', 'Coping activity #3', STRAT, { single: true }), T('n3', 'What do I need to do to make this happen?', 'Where will I do it? Is it available wherever I am? Do I need to prepare anything?')])
      ] },
    { id: 'triggers', custom: 'page', tone: 'b', t: 'What Are My Triggers?', ic: 'eye', mins: 4, intro: 'It is important to learn how to recognise the triggers for cravings and urges to use, so you can reduce your exposure to them. Think about which of the common triggers apply to you.',
      steps: [
        step('Common triggers', 'Tap any that apply to you.', [C('common', 'Common triggers', ['Seeing drugs or substances, or objects linked to use', 'Seeing other people high or using', 'People, places, times or situations linked to use', 'Emotions such as frustration, fatigue or stress', 'Positive emotions such as excitement', 'Physical feelings: sick, shaky, exhausted, tense'])]),
        step('My triggers', 'First, make a list of your craving triggers.', [T('list', 'My craving triggers', 'one per line', { rows: 5 })]),
        step('What I can avoid', 'Triggers I can avoid or be less exposed to.', [T('avoid', 'Triggers I can avoid or reduce my exposure to', 'e.g. not having substances in my home', { rows: 5 })])
      ] },
    { id: 'track', custom: 'page', tone: 'o', t: 'Track My Triggers', ic: 'pencil', mins: 3, intro: 'This activity is for tracking the triggers that pop up as you go about your day. Record the people, places, feelings and situations that prompt cravings today, what you thought and felt, what you did, and what came of it. Add a new entry each time.',
      steps: [
        step('When and what set me up', 'What sets me up to use?', [T('when', 'Date and time', 'e.g. today, around 9 pm', { rows: 1, def: nowStr }), T('trigger', 'Triggers: what sets me up to use?', 'the person, place, feeling or situation')]),
        step('Thoughts, feelings, behavior', 'No judgment, just what happened.', [T('tf', 'What was I thinking and feeling when confronted by my trigger?', 'the thoughts and feelings'), T('behavior', 'What did I do when confronted by my trigger?', 'even a small step counts')]),
        step('What came of it', 'Both sides, honestly.', [T('pos', 'What positive things happened because of my actions?', 'e.g. I felt proud'), T('neg', 'What negative things happened because of my actions?', 'e.g. I felt guilty')])
      ] },
    { id: 'analyze', t: 'Analyzing My Triggers and Craving Plan', ic: 'book', mins: 5, intro: 'Look back at a time you were triggered. Describe the situation, what you felt and did, what helped and what did not, and what you will do differently next time.',
      steps: [
        step('Situation', 'Describe where you were and what was happening.', [T('date', 'Date and time', 'e.g. Friday, 7 pm', { rows: 1, def: nowStr }), T('loc', 'Location', 'where were you?', { rows: 1 }), T('who', 'Who were you with?', 'names or "alone"', { rows: 1 }), T('what', 'What was happening?', 'a few words is fine'), C('type', 'Trigger type: select all that apply', ['Social (friends, parties, bars)', 'Emotional (stress, anxiety, boredom, sadness)', 'Environmental (smell, music, location)', 'Routine or habit (after work, weekends, celebrations)', 'Thought-based (e.g. "I deserve it")', 'Other']), T('typeOther', 'If other, what?', 'optional', { rows: 1 })]),
        step('Thoughts and feelings', 'What went through your mind, and how strong was it?', [T('thoughts', 'What went through my mind?', 'the thoughts in the moment'), T('emotion', 'What was I feeling?', 'e.g. anxious, angry, lonely', { rows: 1 }), R('emoInt', 'How intense was that feeling?', 10, 'None', 'Most intense'), R('urge', 'Urge level: how strong was my urge to use?', 10, 'None', 'Strongest')]),
        step('What I did', 'And the coping skills I used.', [C('did', 'What I did: select one or more', ['Used substances', 'Did not use substances', 'Left the situation', 'Used a coping skill', 'Other']), T('happened', 'Briefly, what happened?', ''), C('coping', 'Coping strategies used: select any that apply', ['Called or texted someone', 'Had a non-alcoholic drink', 'Left early', 'Distracted myself', 'Urge surfing', 'Deep breathing', 'Other']), R('eff', 'How effective was it?', 10, 'Not at all', 'Very effective')]),
        step('Outcome', 'How things looked afterward.', [T('after', 'How did I feel afterward?', ''), T('conseq', 'Any consequences, positive or negative?', '')]),
        step('What helped, and next time', 'Learn from it.', [T('helped', 'What helped', ''), T('didnt', 'What did not help', ''), T('next', 'Three things I will do differently next time', 'one per line', { rows: 4 })])
      ] },
    { id: 'internal', t: 'Observing and Tracking Internal Triggers', ic: 'heart', mins: 4, intro: 'Internal triggers are thoughts, emotions, body sensations or memories that raise the urge to use. They can show up anywhere, even in safe places. Practise noticing and naming them without acting on them.',
      steps: [
        step('Noticing practice', 'Name what is happening inside, then choose what to do.', [I('<b>Common internal triggers</b><ul><li>Stress, anger, loneliness, shame</li><li>Overconfidence ("I can handle just a little")</li><li>Physical discomfort: pain, fatigue, tension</li><li>Mentally replaying the relief using once gave</li></ul><p>Label it: "this is anxiety", "this is craving", "this is an old thought". That creates space between the feeling and what you do next.</p>'), T('noticed', 'What I noticed inside me', 'e.g. a tight chest, "I deserve a drink"')]),
        step('What I did', 'Small steps count as success.', [R('int', 'Intensity rating', 10, 'None', 'Most intense'), T('did', 'What I did instead of using substances', 'pausing, stepping away, breathing, distracting myself'), T('result', 'What was the result after 20 minutes?', '')], 'Even small behaviors count as success if they helped lower the intensity of your urge.'),
        step('Reflect', 'Look at what you have noticed so far.', [T('often', 'What internal triggers seem to show up for me most often?', ''), T('helped', 'What helped interrupt or reduce the intensity of my urges, even slightly?', ''), T('early', 'What early signs can I watch for that my urge to use is growing?', '')], 'You do not have to eliminate internal triggers. Focus on recognising them early and responding on purpose, not automatically.')
      ] },
    { id: 'good-bad', t: 'Remembering the Good and the Bad', ic: 'clock', mins: 4, intro: 'During a craving, it is easy to remember only the good parts of using and forget the costs. Remind yourself of what you gain by staying sober and what giving in would cost you.',
      steps: [
        step('The good of not using', 'Better health and sleep, a sharper mind, steadier emotions, stronger relationships, more time, and extra money.', [T('p1', 'Positive benefit of sobriety #1', ''), T('p2', 'Positive benefit of sobriety #2', ''), T('p3', 'Positive benefit of sobriety #3', '')]),
        step('The cost of using', 'Guilt and shame, strained relationships, setbacks at work or school, health problems and withdrawal, and lost momentum.', [T('n1', 'Negative consequence of using #1', ''), T('n2', 'Negative consequence of using #2', ''), T('n3', 'Negative consequence of using #3', '')], 'Remind yourself what you have to lose, and that you will not really feel better if you relapse.')
      ] },
    { id: 'urges-log', t: 'Urges Log', ic: 'pencil', mins: 3, intro: 'Urges are not a sign of failure. They are like ocean waves: they rise, peak, and fade. You win every time you get through one without using. Keep a log of your urges and how you handle them. Add a new entry each time.',
      steps: [
        step('The urge', 'Date, situation and how strong.', [I('<b>An example log</b><div class="cp-ex"><p><i>4/16</i> Stressed after a disagreement with my boss. <b>75</b>. Shut myself in the office and relaxed. Felt better after 20 minutes.</p><p><i>4/17</i> Antsy at bedtime. <b>60</b>. Took a hot shower and listened to a relaxation tape. Shower worked better.</p><p><i>4/18</i> Went to the diner where I used to drink. <b>80</b>. Ordered tonic with lime. Close call: should have prepared in advance.</p><p><i>4/19</i> Payday, a coworker suggested partying. <b>68</b>. Suggested coffee instead. Coworker agreed.</p></div>'), T('when', 'Date', 'e.g. today', { rows: 1, def: nowStr }), T('situation', 'Situation or trigger, with thoughts and feelings', 'include any thoughts or feelings that seemed to trigger the urge'), R('strength', 'Urge intensity (1 to 100)', 100, 'Mild', 'Strongest', 1)]),
        step('How I handled it', 'What you did and whether it helped.', [T('coping', 'Coping behaviors', 'what I did'), C('helped', 'Did it help?', ['Helped a lot', 'Helped a little', 'Did not help'], { single: true }), T('mins', 'How long until the urge went away?', 'e.g. about 20 minutes', { rows: 1 })], 'If it feels like too much, tap HELP any time.')
      ] },
    { id: 'urge-surfing', t: 'Ride the Wave with Urge Surfing', ic: 'wave', mins: 5, intro: 'Urges are like ocean waves: small at first, then they grow, crest, and break. Instead of fighting the urge or obeying it, watch it as a changing experience. Ride the rising side, stay on top until it crests, and glide in. Each time you let an urge pass without using, future urges get weaker.',
      steps: [
        step('Before the wave', 'Name what you are facing.', [T('trigger', 'Trigger', 'what set it off?'), R('peak', 'How strong is the urge right now?', 10, 'None', 'Peak', 0)]),
        step('Ride it', 'Stay with each step for about 30 seconds.', [I('<b>The script</b><ol><li>Acknowledge the urge. Name it: "I am noticing a strong urge to use."</li><li>Notice your thoughts and feelings without trying to change them. Notice where they show up in your body. Breathe slowly and describe the sensations without judging.</li><li>Remind yourself it is okay to have urges. An urge is a feeling, not a "must". Some discomfort is okay. An urge is temporary and will pass on its own.</li></ol>'), G([['Acknowledge and name it', 30, 'up', 'Say: "I am noticing a strong urge to use."'], ['Notice it without judging', 30, 'hold', 'Where do you feel it in your body?'], ['Remind yourself it will pass', 30, 'down', 'A feeling, not a must. It is temporary.']], 1, 'Follow the circle. Stay with the urge for 2 to 3 minutes, then choose a safe action.')]),
        step('Log it', 'Reflecting makes the next wave easier.', [R('peak2', 'Peak intensity', 10, 'None', 'Peak', 0), T('mins', 'Minutes until it eased', 'e.g. 8', { rows: 1 }), C('safe', 'Safe action I chose', DOING), T('safeOther', 'Something else I did', 'optional', { rows: 1 })])
      ] },
    { id: 'support', t: 'Reaching for Social Support', ic: 'phone', mins: 3, intro: 'Talking with a peer mentor, sponsor, friend or family member can help you stay on track. It can be hard to reach out, but someone will listen. Start small by naming what kind of help you want. You may not even need to talk about the craving.',
      steps: [
        step('Pick the right person and moment', 'Match the ask to the person.', [I('<ul><li>Reach out to close friends or family for emotional support, practical favors, or advice.</li><li>Ask "Do you have a few minutes to chat?" before diving into heavy topics.</li><li>Do not wait until you hit empty. Asking early makes it easier to accept help.</li></ul>'), C('kinds', 'People I could reach out to', ['Family', 'Friend', 'Sponsor', 'Peer mentor', 'Counselor', 'Support group']), T('names', 'Their names and numbers', 'e.g. Sam 555-0100')]),
        step('Make it easy to say yes', 'Ask for something specific.', [I('<p>Instead of "I am struggling", try "I have had a rough day and would love company for a short walk". If you are not sure what you need, say that: "I do not even know what to ask for right now, I just do not want to be alone". Keep it two-way: stay curious about them and thank them for showing up.</p>'), T('say', 'What I could say', 'e.g. "Rough moment. Can you talk?"'), C('how', 'How I will reach them', ['Call', 'Text', 'In person', 'Video call'])]),
        step('Build new connections', 'Over time, grow your circle.', [I('<p>Start with shared activities, where you connect naturally with no pressure. Look in community spaces too.</p>'), C('conn', 'Things I could try', ['Join a class', 'Hobby club', 'Sports group', 'Volunteer project', 'Library or community center', 'Faith group', 'Peer support group']), RS('<b>If you are overwhelmed, reach out now</b><a href="tel:988">Call or text 988 · National Suicide Hotline</a><a href="sms:838255">Text 838255 · Veterans Helpline</a><a href="tel:18006624357">Call 1-800-662-4357 · SAMHSA Hotline</a>')])
      ] },
    { id: 'square-breathing', t: 'Pause and Breathe: Square Breathing', ic: 'wind', mins: 3, intro: 'Box breathing helps you slow down your breathing. Counting to four gives your mind something to do, calms your nervous system, and lowers stress in your body. You can do it anywhere: at work, at home, or in public.',
      steps: [
        step('Get set', 'Sit, stand or lie down.', [I('<p>If you are sitting, make sure your back is supported and your feet are on the floor. Notice the rise and fall of your chest and stomach. If your chest rises but your stomach does not, you are breathing shallowly. Let your stomach rise too.</p>'), C('len', 'Seconds per side. If four feels too long, start with two or three.', ['2 seconds', '3 seconds', '4 seconds'], { single: true }), SC('before', 'How tense do I feel right now?')]),
        step('Four steps', 'Repeat for about 30 seconds.', [I('<ol><li>Breathe in, counting to four slowly. Feel the air enter your lungs.</li><li>Hold your breath for four. Try not to inhale or exhale.</li><li>Slowly breathe out through your mouth for four.</li><li>Wait four seconds before you breathe in again.</li></ol>'), G([['Breathe in', 4, 'up'], ['Hold', 4, 'hold'], ['Breathe out', 4, 'down'], ['Wait', 4, 'hold']], 2, 'Follow the circle until you feel re-centered, relaxed and in control.', { scalable: true })]),
        step('Check in again', 'Notice any change.', [SC('after', 'How tense do I feel now?'), T('noticed', 'What I noticed', 'optional')])
      ] },
    { id: 'distract', t: 'My Distracting Activities', ic: 'run', mins: 4, intro: 'One way to deal with cravings is to get your mind on something else. A distracting activity helps you redirect your attention and get through the urge wave. Choose by how much energy you have and what kind of mental reset you need.',
      steps: [
        step('Quick and low-effort', 'For when you feel overwhelmed or tired.', [I('<ul><li><b>Sensory reset:</b> hold an ice cube, eat something sour, take a cold or warm shower, light a scented candle.</li><li><b>Short and light media:</b> funny animal videos, a comfort show, stand-up clips.</li><li><b>Fidget and move:</b> squeeze a stress ball, stretch, step outside for a short walk.</li></ul>'), C('low', 'Ones I would try', ['Sensory reset', 'Short and light media', 'Fidget and move'])]),
        step('Medium-effort', 'These work well for shifting your focus.', [I('<ul><li><b>Puzzles and word games:</b> crossword, Sudoku, jigsaw, or an A to Z game of movies, foods or places.</li><li><b>Everyday tasks:</b> tidy one small area, cook a simple snack, make a new playlist.</li><li><b>Connect:</b> call or text a friend about something unrelated to what is stressing you.</li></ul>'), C('mid', 'Ones I would try', ['Puzzles and word games', 'Everyday tasks', 'Connect'])]),
        step('High-effort and immersive', 'Best for longer breaks, when you have time to get into them.', [I('<ul><li><b>Hands-on projects:</b> draw, paint, build something, bake, garden.</li><li><b>Deep dive:</b> read an engaging book, or research a random topic you are curious about.</li><li><b>Get out and about:</b> a bookstore, library, museum, or a drive.</li></ul>'), C('high', 'Ones I would try', ['Hands-on projects', 'Deep dive', 'Get out and about'])]),
        step('My own list', 'Make it yours.', [T('top', 'My top three for the first 15 minutes of an urge', 'one per line', { rows: 3 }), T('where', 'Where I keep what I need', 'e.g. headphones by the door')])
      ] }
  ];

  const LESSONS = [
    { id: 'm1', t: 'What Are Cravings?', mins: 3, practice: [['l:m4', 'Next lesson: What to Do About Cravings']], blocks: [
      ['p', 'A craving is an intense urge to do something. Everyone experiences cravings. A person might crave something positive like social contact or affection, or something that won’t hurt them unless it really goes too far like pickles or screen-time. People can also have urges to engage in harmful behaviors such as using substances, engaging in reckless spending, or gambling.'],
      ['p', 'Here, we are focusing on the cravings associated with recovery from substance use. These can show up as thoughts, emotions, or physical sensations that pull you toward using, even when part of you wants to stay sober.'],
      ['p', 'Cravings are the result of the interactions between the brain and chemical substances during periods of active use. Drugs and alcohol directly affect neurotransmitter levels in the brain, particularly dopamine, the neurotransmitter responsible for pleasure, reward, and motivation. During periods of active substance use, the brain connects feelings of pleasure to using the drug. As the body acclimates and develops a tolerance to the drug, a greater amount is needed to produce the same pleasurable feelings. This cycle is what leads to addiction. When a person stops using the substance they experience withdrawal. As part of this process the brain creates the craving sensation as it adjusts to reduced levels of substances and the changing levels of neurotransmitters. This adaptation process is the reason cravings are an expected and normal part of early recovery.'],
      ['p', 'The severity and frequency of cravings are influenced by the type of substance used, the length of time a substance was used, and the person’s relapse history. In general, cravings are stronger and more frequent when you have used a substance longer and have had multiple relapses. Cravings are often triggered by internal and external cues. They can be intense and hard to ignore. When we experience cravings, it may feel like the only thing we can do is give in. But that’s not true!'],
      ['p', 'The good news is most individual cravings last only a short time, from 3 to 30 minutes. Most urges peak and subside like a wave within a few minutes, although some context triggered cravings may last longer. Overall, cravings are short-lived, predictable, and controllable. It’s possible to do things that reduce the frequency of craving episodes and to learn strategies that improve your ability to tolerate uncomfortable feelings until the urge to use passes. With practice, your coping skills will get stronger while the cravings will get weaker, and you’ll feel more confident in handling them when they pop up.'],
      ['p', '<b>So, what can you do about cravings and urges?</b>']] },
    { id: 'm2', t: 'What Cravings Can Look Like', mins: 3, practice: [['l:m3', 'Next lesson: Identifying Triggers']], blocks: [
      ['p', 'In the first module we talked about how a craving is a powerful feeling that pushes you toward using substances, even when you don’t want to. It can feel like a strong mental or physical need to use the drug. Cravings happen because a person used substances over a longer period of time and then stopped. It takes time for the brain and body to adjust to sobriety, and during that period of adjustment, cravings happen. Craving can happen during all stages of recovery and last for some time after you become sober. But don’t worry: cravings are a normal part of recovery and there are strategies you can learn to help you cope and stay successful. Let’s take a look at some facts about craving.'],
      ['p', '<b>Cravings look different for everyone.</b> Here are some ways cravings might show up for you:'],
      ['ul', ['<b>Physical feelings:</b> You might feel shaky, sweaty, or have a racing heart.', '<b>Thoughts:</b> You might think, “I want to use,” or “It would be fun to get high.”', '<b>Emotions:</b> Cravings can come with feelings like anxiety, frustration, or sadness.', '<b>Behaviors:</b> You might find yourself lingering near places where you’ve used substances before, or spending time with others who are still using.']],
      ['p', '<b>Cravings are predictable.</b> They are frequently triggered by exposure to certain things, which we call triggers. Triggers can be internal (like your thoughts, emotions, and physical sensations in your body) or external (like the people, places, events, and objects around you). Building awareness of your craving triggers can help you avoid or manage them.'],
      ['p', '<b>Cravings might feel intense, but they are temporary.</b> Most cravings only last a few minutes. Think of a craving like a wave in the ocean. It starts small, gets bigger, and then crashes and disappears. Even though cravings can feel overwhelming at first, they are time-limited and will pass. The key is not giving in to the craving. The more you ignore the craving and choose not to use, the weaker it becomes.'],
      ['p', '<b>Cravings get easier over time.</b> At the start of your recovery, cravings may be stronger and more frequent. But over time, they will get weaker and less intense. Each time you resist the urge to use, the craving loses power. Stopping substance use completely is the fastest way to get rid of cravings. If you don’t reward a craving with the drug, it will eventually go away. By staying sober, even when cravings are strong, you’ll find that the cravings become less powerful and easier to ignore. The more you practice coping with cravings over time, the better you will be at handling them.']] },
    { id: 'm3', t: 'Identifying Triggers to Reduce the Frequency of Cravings', mins: 3, practice: [['a:craving-plan', 'Make a Craving Plan'], ['a:triggers', 'What Are My Triggers?']], blocks: [
      ['p', 'Cravings, or urges to use a substance, are most often experienced early in treatment, but may persist for weeks, months, and sometimes even years after active use stops. Craving may feel intense and uncomfortable, but experiencing these feelings does not mean something is wrong or that you have made a mistake. Remember, craving happens as part of the process of your brain and body adjusting to not using substances.'],
      ['p', 'Cravings can be triggered by objects, events, sensations, and thoughts. One of the ways to reduce the frequency of craving episodes is to reduce your exposure to known triggers. Because craving will occur, it is important for you to spend some time identifying your triggers and building up your ability to make it through craving episodes. Triggers fall into two general categories: external and internal.'],
      ['p', '<b>External triggers</b> or context cues include things in the environment that remind you of using. This could include seeing the actual drug, being in a place where you typically used the drug, seeing people associated with drug use, or even the times of day when you used to use substances.'],
      ['p', '<b>Internal triggers</b> include physical sensations and signs such as feeling sick, a tightness in your stomach, tense muscles, fatigue, or a rising sense of anxiety throughout your body. Internal triggers also include thoughts and psychological cues such as frequent thoughts about how using substances felt good, remembering times you used substances in the past, planning how you would obtain your drug of choice, feeling emotionally overwhelmed, or thinking negative thoughts about yourself.'],
      ['p', 'Think about the trigger categories above: external/environmental and internal/thoughts/feelings. Ask yourself:'],
      ['ul', ['What areas are most strongly associated with your craving episodes?', 'What are your triggers?', 'Which of your triggers are harder to deal with? Which are easier?', 'Are there any triggers you can avoid altogether?', 'What can you do to reduce your exposure to these triggers?']],
      ['p', 'When you are ready, go to the activity “Make a Craving Plan” or “What Are My Triggers?” to create some plans and monitor your progress.']] },
    { id: 'm4', t: 'What to Do About Cravings', mins: 3, practice: [['a:craving-plan', 'Make a Craving Plan'], ['a:square-breathing', 'Square Breathing'], ['a:distract', 'My Distracting Activities'], ['a:support', 'Reaching for Social Support'], ['a:urge-surfing', 'Ride the Wave with Urge Surfing'], ['a:good-bad', 'Remembering the Good and the Bad']], blocks: [
      ['p', 'The simplest way to deal with cravings and urges is to try to avoid them in the first place by reducing your exposure to your triggers. But sometimes triggers cannot be avoided and you will need to find a way to cope with craving. Identifying coping strategies that work for you and making a plan to deal with craving (“Make a Craving Plan”) is an important support for your sobriety. Several coping strategies that others have found helpful are presented below:'],
      ['ol', ['<b>Pause and breathe.</b> Take a deep breath. Focus on the present moment. We’ll cover these types of skills in more depth later. For now, check out this brief, guided breath activity to get started: “Square Breathing.”', '<b>Get involved in a distracting activity.</b> Reading, doing a hobby, going to a movie, or exercising are good examples of distracting activities. Once you are interested in something else, you will find that the urges go away. Need help finding an activity? Check out “My Distracting Activities” and choose some you would like to try.', '<b>Talk it through.</b> Talk to friends or family members about craving when it occurs. Talking about cravings and urges can be very helpful in pinpointing its source. Talking about the craving can help to discharge the feeling and restore honesty to your relationship. Experiencing a craving is nothing to feel bad about. See “Reaching for Social Support.”', '<b>Urge surf.</b> Many people try to cope with their urges by gritting their teeth and toughing it out. Some cravings, especially when you first return to the environment where you used to use substances, are especially strong. When this happens, it can be useful to stay with the urge until it passes. This technique is called urge surfing. If you want to try it now, go to the “Ride the Wave with Urge Surfing” activity.', '<b>Challenge your memories.</b> When experiencing a craving, people tend to focus on the positive memories of using substances and to ignore the negative consequences. It can be helpful to remind yourself of the negative aspects of using as well as the positive benefits of not using when craving strikes. Reminding yourself of what you have to lose and that you won’t really feel better if you relapse can motivate you to resist the urge. See “Remembering the Good and the Bad.”']]] },
    { id: 'm5', t: 'Understanding and Identifying Triggers', mins: 3, practice: [['a:triggers', 'What Are My Triggers?'], ['a:track', 'Track My Triggers']], blocks: [
      ['p', 'Triggers are people, places, objects, feelings, and times that can cause cravings. Everyone has triggers. Some are obvious, some are subtle. Being aware of your triggers is an important step in maintaining control over your recovery.'],
      ['p', '<b>Consider the following example.</b> A person receives their paycheck at the end of each week. Every Friday night they go out with friends, party, and use substances. What might their triggers be? Their triggers could be:'],
      ['ul', ['Friday night', 'Certain friends who party', 'Evening/after work hours', 'A bar or club', 'Having money available']],
      ['p', 'Over time, the person’s brain has come to associate these triggers with substance use. Now, the presence of even one trigger can prompt thoughts, cravings, and movement toward using substances. This is called the <b>trigger → thought → craving → use</b> cycle, and it can feel overwhelming.'],
      ['p', 'Stopping the craving process is an important part of treatment that depends on three main activities:'],
      ['ol', ['<b>Identify your triggers</b> (reflect on what is associated with substance use for you)', '<b>Prevent exposure to triggers</b> whenever possible (e.g., the person in the example could decide not to go to the club)', '<b>Cope with triggers differently</b> than in the past (i.e., choose to do something that is not using substances)']],
      ['p', 'Remember: triggers affect your brain and cause cravings even if you’ve decided to stop. Changing your behavior and limiting exposure to triggers is essential to maintaining sobriety. Take some time to reflect and think about:'],
      ['ul', ['What are some of the strongest triggers for you?', 'What particular triggers might be a problem in the near future?', 'What strategies could you use to prevent exposure to or cope with these triggers?']]] }
  ];
  const lessonOf = id => LESSONS.find(x => x.id === id);
  /* Only these activities are shown for now. The other worksheets stay in ACTS and come back by adding their ids here. */
  const ENABLED = ['craving-plan', 'triggers', 'track'];
  const VIS = ACTS.filter(a => ENABLED.includes(a.id));
  const actOf = id => VIS.find(x => x.id === id);
  /* Activities come one step at a time: a step opens once the one before it has been saved. */
  const unlocked = id => VIS.some(a => a.id === id);   // every step is open: people can jump between the tabs freely
  const nextAct = id => { const i = VIS.findIndex(a => a.id === id); return VIS[i + 1] || null; };
  const linkOk = to => to.startsWith('l:') || (ENABLED.includes(to.slice(2)) && unlocked(to.slice(2)));

  /* ───────── game layer: XP, levels, streak, badges, daily challenge ───────── */
  const LEVELS = [[0, 'Seedling'], [60, 'Steady'], [140, 'Wave Rider'], [250, 'Anchor'], [400, 'Pathfinder'], [600, 'Trailblazer'], [850, 'Summit']];
  const lvInfo = x => { let i = 0; LEVELS.forEach((l, n) => { if (x >= l[0]) i = n; }); const cur = LEVELS[i][0], nxt = LEVELS[i + 1] ? LEVELS[i + 1][0] : null; return { i, name: LEVELS[i][1], cur, nxt, pct: nxt ? Math.round((x - cur) / (nxt - cur) * 100) : 100 }; };
  const types = () => new Set((S.notebook || []).map(e => e.type));
  const BADGES = [
    { id: 'first', n: 'First Step', d: 'Save any activity', ic: 'check', ok: () => (S.notebook || []).length >= 1 },
    { id: 'plan', n: 'Plan Maker', d: 'Make a craving plan', ic: 'target', ok: () => types().has('craving-plan') },
    { id: 'surf', hide: true, n: 'Wave Rider', d: 'Ride the wave', ic: 'wave', ok: () => types().has('urge-surfing') },
    { id: 'calm', hide: true, n: 'Calm Breather', d: 'Try square breathing', ic: 'wind', ok: () => types().has('square-breathing') },
    { id: 'reach', hide: true, n: 'Reaching Out', d: 'Plan your support', ic: 'phone', ok: () => types().has('support') },
    { id: 'explorer', hide: true, n: 'Explorer', d: 'Try 5 different activities', ic: 'compass', ok: () => types().size >= 5 },
    { id: 'habit', n: 'Habit Builder', d: 'Save 10 times', ic: 'book', ok: () => (S.notebook || []).length >= 10 },
    { id: 'streak3', n: '3-Day Streak', d: 'Practice 3 days in a row', ic: 'clock', ok: () => ((S.cpStreak || {}).n || 0) >= 3 },
    { id: 'all', n: 'All Three', d: 'Try every activity', ic: 'flag', ok: () => types().size >= VIS.length },
    { id: 'learn1', n: 'Curious Mind', d: 'Finish your first lesson', ic: 'eye', ok: () => Object.keys(S.lessonsRead || {}).length >= 1 },
    { id: 'learn5', n: 'Cravings Scholar', d: 'Finish all 5 lessons', ic: 'heart', ok: () => Object.keys(S.lessonsRead || {}).length >= LESSONS.length }
  ];
  const dayNum = () => Math.floor(new Date(today() + 'T12:00:00') / 864e5);
  const challenge = () => VIS[dayNum() % VIS.length];   // today's challenge pays double XP
  const MOTIVE = ['Great start', 'Nice, keep going', 'Halfway there', 'Almost there', 'Last step, you have got this'];
  const cheer = (i, n) => MOTIVE[Math.min(MOTIVE.length - 1, Math.round(i / Math.max(1, n - 1) * (MOTIVE.length - 1)))];
  function bumpStreak() {
    const s = S.cpStreak = S.cpStreak || { n: 0, last: null }, y = new Date(); y.setDate(y.getDate() - 1);
    if (s.last === today()) return; s.n = s.last === y.toISOString().slice(0, 10) ? s.n + 1 : 1; s.last = today();
  }
  /* XP for saving a NEW entry: 30 for a new activity, 15 for a repeat, +10 for finishing the guided part, x2 on the daily challenge, once per activity per day */
  function award(act) {
    const before = S.cpXP || 0, notes = [], day = (S.cpXPDay = S.cpXPDay || {});
    let gain = 0;
    if (day[act.id] !== today()) {
      const firstTime = !entries(act.id).length; gain = firstTime ? 30 : 15; notes.push(firstTime ? 'New activity +30' : 'Practice again +15');
      if (CP.guided) { gain += 10; notes.push('Guided practice +10'); }
      if (challenge().id === act.id) { gain *= 2; notes.push('Daily challenge ×2'); }
      day[act.id] = today();
    } else notes.push('Already earned XP for this today');
    bumpStreak(); S.cpXP = before + gain;
    return { before, after: S.cpXP, gain, notes, levelUp: lvInfo(S.cpXP).i > lvInfo(before).i, badges: [] };
  }
  function newBadges(r) {
    const have = (S.cpBadges = S.cpBadges || {});
    BADGES.forEach(b => { if (!b.hide && !have[b.id] && b.ok()) { have[b.id] = today(); r.badges.push(b); } });
  }

  const nb = () => (S.notebook = S.notebook || []);
  const drafts = () => (S.cpDrafts = S.cpDrafts || {});
  const fav = () => (S.cpFav = S.cpFav || {});
  const entries = id => nb().filter(e => e.type === id);
  const CP = { act: null, layer: null, picker: null, step: 0, a: {}, editId: null, intro: true, guided: false, reward: null, lesson: null, tab: 'act' };
  const fieldsOf = act => act.steps.flatMap(s => s.fields).filter(f => f.k);
  const blank = act => { const a = {}; fieldsOf(act).forEach(f => { a[f.k] = f.type === 'chips' ? (f.single ? '' : []) : f.type === 'scale' ? 0 : (f.def ? f.def() : ''); }); return a; };
  const fieldOf = k => fieldsOf(CP.act).find(f => f.k === k);
  const hasAny = a => fieldsOf(CP.act).some(f => { const v = a[f.k]; if (f.def && v === f.def()) return false; return Array.isArray(v) ? v.length : v; });

  const done = () => {   // the first activity saved each day counts as the day's activity
    if (S.focusDone !== today()) { S.focusDone = today(); S.activities = (S.activities || 0) + 1; earn(20, 'Activity: Managing Cravings'); S.lastAct = 'cravings'; return true; }
    return false;
  };

  /* ───────── guided breathing / surfing ───────── */
  let GT = null;
  const stopGuide = () => { if (GT) { clearInterval(GT.iv); GT = null; } };
  const guideHTML = f => `<div class="cp-guide"><div class="cp-orb" data-k="down"></div><b class="cp-gl">Ready when you are</b><small class="cp-gs">${f.note || ''}</small><button type="button" class="btn ghost cp-gb" data-act="cp-guide">Start</button></div>`;
  function runGuide(btn) {
    const f = CP.act.steps[CP.step].fields.find(x => x.type === 'guide'), box = btn.closest('.cp-guide'), orb = $('.cp-orb', box), gl = $('.cp-gl', box), gs = $('.cp-gs', box);
    if (GT) { stopGuide(); orb.dataset.k = 'down'; gl.textContent = 'Ready when you are'; gs.textContent = f.note || ''; btn.textContent = 'Start'; return; }
    let r = 0, p = 0, t = 0; btn.textContent = 'Stop';
    const secsOf = ph => f.scalable ? (parseInt(CP.a.len, 10) || 4) : ph[1];
    const show = () => { const [lab, , kind, hint] = f.phases[p], secs = secsOf(f.phases[p]); gl.textContent = lab; gs.textContent = (hint ? hint + ' · ' : '') + (secs - t) + (f.rounds > 1 ? ' · round ' + (r + 1) + ' of ' + f.rounds : ''); orb.style.transitionDuration = secs + 's'; if (kind !== 'hold') orb.dataset.k = kind; };
    GT = { iv: setInterval(() => {
      t++; if (t >= secsOf(f.phases[p])) { t = 0; p++; if (p >= f.phases.length) { p = 0; r++; } if (r >= (f.rounds || 1)) { stopGuide(); CP.guided = true; gl.textContent = 'Nicely done'; gs.textContent = 'Take a moment, then continue.'; btn.textContent = 'Again'; orb.dataset.k = 'down'; return; } }
      show();
    }, 1000) };
    show();
  }

  /* ───────── screens ───────── */
  const chips = (f, v) => { const list = f.opts.some(o => o.length > 26);   // long options read better as a list than as pills
    return `<div class="cp-chips${list ? ' list' : ''}">${f.opts.map(o => { const on = f.single ? v === o : v.includes(o); return `<button type="button" class="cp-chip${on ? ' on' : ''}" data-act="cp-chip" data-k="${f.k}" data-v="${esc(o)}" aria-pressed="${on}">${list ? `<i class="cp-tk">${ic('check', 12, 3.4)}</i>` : ''}<span>${esc(o)}</span></button>`; }).join('')}</div>`; };
  const lbl = f => (CP.act && f.q === CP.act.steps[CP.step].t) ? '' : `<span>${f.q}</span>`;
  const scale = (f, v) => `<div class="cp-scale" role="radiogroup">${f.labels.map((l, n) => `<button type="button" role="radio" aria-checked="${v === n + 1}" class="cp-sc${v === n + 1 ? ' on' : ''}" data-act="cp-scale" data-k="${f.k}" data-v="${n + 1}"><b>${n + 1}</b><small>${l}</small></button>`).join('')}</div>`;
  function fieldHTML(f) {
    if (f.type === 'guide') return guideHTML(f);
    if (f.type === 'info') return `<div class="cp-infob">${f.html}</div>`;
    if (f.type === 'res') return `<div class="cp-res">${f.html}</div>`;
    if (f.type === 'link') { const ls = f.links.filter(([to]) => linkOk(to)); if (!ls.length) return ''; return `<div class="cp-links">${f.label ? `<span>${f.label}</span>` : ''}${ls.map(([to, lab]) => `<button type="button" class="cp-link" data-act="cp-goto" data-to="${to}">${lab}${ic('chev', 14, 2.4)}</button>`).join('')}</div>`; }
    const v = CP.a[f.k];
    if (f.type === 'rng') { const set = v !== '', n = set ? v : Math.round((f.min + f.max) / 2); return `<div class="cp-fld">${lbl(f)}<div class="cp-rg${set ? ' set' : ''}"><input type="range" class="cp-rgi" data-k="${f.k}" min="${f.min}" max="${f.max}" step="1" value="${n}" aria-label="${esc(f.q)}"><output>${set ? n : 'Slide'}</output></div><div class="cp-rl"><small>${f.lo}</small><small>${f.hi}</small></div></div>`; }
    if (f.type === 'text') return `<label class="cp-fld">${lbl(f)}<textarea class="cp-in" rows="${f.rows || 2}" data-k="${f.k}" placeholder="${esc(f.ph || '')}">${esc(v)}</textarea></label>`;
    return `<div class="cp-fld">${lbl(f)}${f.type === 'chips' ? chips(f, v) : scale(f, v)}</div>`;
  }
  /* ───────── Make a Craving Plan: one page, choose 2 or 3 strategies, then say how ───────── */
  const STRATS = [
    { n: 'Pause and breathe', ic: 'wind', tone: 'g', sub: 'Practice “Square Breathing”', ph: 'e.g. When I feel a craving, I will breathe in for 4, hold for 4, out for 4. I can do this anywhere.' },
    { n: 'Get involved in a distracting activity', ic: 'run', tone: 'p', sub: 'Explore “My Distracting Activities”', ph: 'e.g. I will go for a short walk or play music. I will keep my headphones and a playlist ready.' },
    { n: 'Talk it through', ic: 'users', tone: 'b', sub: 'Reach for “Social Support”', ph: 'e.g. I will text Sam as soon as I notice an urge. I will keep their number at the top of my phone.' },
    { n: 'Urge surf', ic: 'wave', tone: 't', sub: 'Ride the Wave with “Urge Surfing”', ph: 'e.g. I will sit somewhere quiet, name the urge, and watch it rise and fall for a few minutes.' },
    { n: 'Challenge your thoughts', ic: 'bulb', tone: 'k', sub: 'Remember “the Good & the Bad”', ph: 'e.g. I will read my list of what I gain by staying sober and what using would cost me.' }
  ];
  const stratOf = n => STRATS.find(x => x.n === n);
  const selected = () => [1, 2, 3].map(k => CP.a['c' + k]).filter(Boolean);
  function toggleStrat(name) {
    const a = CP.a, i = [1, 2, 3].find(k => a['c' + k] === name);
    if (i) { for (let k = i; k < 3; k++) { a['c' + k] = a['c' + (k + 1)]; a['n' + k] = a['n' + (k + 1)]; } a.c3 = ''; a.n3 = ''; }
    else { const e = [1, 2, 3].find(k => !a['c' + k]); if (!e) return toast('You can choose up to 3'); a['c' + e] = name; }
  }
  const PLAN_ART = '<svg class="cpl-art" viewBox="0 0 200 130" aria-hidden="true" preserveAspectRatio="xMaxYMax slice"><path d="M0 100c30-34 62-34 92-10s60 22 108-14v54H0z" fill="rgba(255,255,255,.35)"/><path d="M60 130c0-34 8-58 30-78 4 26 0 54-30 78z" fill="#8ED0A5"/><path d="M96 130c-6-30 2-58 28-84 6 28 0 60-28 84z" fill="#6DBB8C"/><path d="M150 130c-4-24 2-46 22-64 4 22 0 46-22 64z" fill="#8ED0A5"/><circle cx="170" cy="24" r="9" fill="rgba(255,255,255,.7)"/></svg>';
  const backBtn = () => { const i = VIS.findIndex(a => a.id === CP.act.id); return i > 0 ? `<button class="btn ghost" data-act="cp-prevact">Back</button>` : `<button class="btn ghost" data-act="cp-cancel-ask">Cancel</button>`; };
  const saveLabel = () => nextAct(CP.act.id) ? 'Continue' : 'Save and Finish';
  const STEPNAME_ = { 'craving-plan': 'Craving plan', triggers: 'Triggers', track: 'Track' };
  const stepBar = () => `<div class="cpt" role="tablist" aria-label="Steps">${VIS.map((a, n) => { const d = entries(a.id).length > 0, cur = CP.act && CP.act.id === a.id, ok = unlocked(a.id);
    return `<button type="button" class="cpt-s${d ? ' done' : ''}${cur ? ' cur' : ''}${ok ? '' : ' lock'}" role="tab" aria-selected="${cur}" data-act="cp-tab" data-id="${a.id}"${ok ? '' : ' disabled'}><i></i><b>${STEPNAME_[a.id] || a.t}</b></button>`; }).join('')}</div>`;
  function switchAct(act) {
    if (CP.act && hasAny(CP.a) && !CP.reward) draft();
    CP.lesson = null; CP.act = act; CP.a = blank(act); CP.step = 0; CP.editId = null; CP.intro = false; CP.guided = false; CP.reward = null;
    const d = drafts()[act.id], e = entries(act.id).slice().pop();
    if (d) { Object.assign(CP.a, d.a); CP.editId = d.editId || null; } else if (e) { Object.assign(CP.a, JSON.parse(JSON.stringify(e.a))); CP.editId = e.id; }
    const t = $('.fh-t', CP.layer); if (t) t.textContent = act.t;
    paint(body()); CP.layer.scrollTop = 0;
  }
  function planHTML() {
    const a = CP.a, sel = selected(), n = sel.length, done = entries('craving-plan').length, idx = VIS.findIndex(x => x.id === 'craving-plan');
    return `<div class="cp-wrap cpl">${stepBar()}
      <div class="cpl-hero">${PLAN_ART}<h2>Make a Craving Plan</h2><p>Pick a few coping strategies and write how you will use each one when a craving hits.</p>
        <div class="cpl-meta"><span>${ic('clock', 16, 1.8)}5–10 minutes</span><span>${ic('book', 16, 1.8)}Saved in your Notebook</span></div></div>
      <section class="cpl-sec"><div class="cpl-sh"><span class="cpl-n">1</span><div><b>Choose 2 or 3 coping strategies</b><small>Pick the ones you want in your plan.</small></div></div>
      <div class="cpl-grid">${STRATS.map(x => { const on = sel.includes(x.n); return `<button type="button" class="cpl-s ${x.tone}${on ? ' on' : ''}" data-act="cp-strat" data-s="${esc(x.n)}" aria-pressed="${on}"><span class="cpl-ck">${ic('check', 12, 3.4)}</span><span class="cpl-ic">${ic(x.ic, 22, 1.7)}</span><b>${x.n}</b><small>${x.sub}</small></button>`; }).join('')}</div></section>
      <section class="cpl-sec"><div class="cpl-sh"><span class="cpl-n">2</span><div><b>Build your craving plan</b><small>Name it, then say how you will do each one.</small></div></div>
      <label class="cp-fld cpl-name"><span>Name for my plan</span><span class="cpl-nw">${ic('pencil', 18, 1.8)}<textarea class="cp-in" rows="1" data-k="name" placeholder="e.g. My evening plan">${esc(a.name)}</textarea></span></label>
      ${sel.length ? sel.map((nm, j) => { const x = stratOf(nm); return `<div class="cpl-c ${x.tone}"><div class="cpl-ch"><span class="cpl-ic">${ic(x.ic, 20, 1.7)}</span><div><small>Coping activity #${j + 1}</small><b>${x.n}</b></div></div><label class="cp-fld"><span>What do I need to do to make this happen?</span><textarea class="cp-in" rows="3" data-k="n${j + 1}" placeholder="${esc(x.ph)}">${esc(a['n' + (j + 1)])}</textarea></label></div>`; }).join('') : `<div class="cpl-empty"><span>${ic('plus', 20, 2)}</span>Choose a strategy above and it will appear here.</div>`}</section>
      <div class="cp-nav cpl-nav">${backBtn()}<button class="btn cpl-save" data-act="cp-save">${saveLabel()}</button></div></div>`;
  }
  /* one-page layout (same style as the craving plan): hero, then one card per section */
  function pageHTML(act) {
    const idx = VIS.findIndex(x => x.id === act.id);
    return `<div class="cp-wrap cpl">${stepBar()}
      <div class="cpl-hero ${act.tone || 'b'}">${PLAN_ART}<h2>${act.t}</h2><p>${act.intro}</p>
        <div class="cpl-meta"><span>${ic('clock', 16, 1.8)}About ${act.mins} minutes</span><span>${ic('book', 16, 1.8)}Saved in your Notebook</span></div></div>
      ${act.steps.map((st, n) => `<section class="cpl-sec"><div class="cpl-sh"><span class="cpl-n">${n + 1}</span><div><b>${st.t}</b><small>${st.d}</small></div></div>${st.fields.map(fieldHTML).join('')}${st.info ? `<p class="cp-note cp-info">${st.info}</p>` : ''}</section>`).join('')}
      <div class="cp-nav cpl-nav">${backBtn()}<button class="btn cpl-save" data-act="cp-save">${saveLabel()}</button></div></div>`;
  }
  function body() {
    const act = CP.act, i = CP.step;
    if (CP.intro) {
      const saved = entries(act.id).slice().reverse(), hasDraft = !!drafts()[act.id];
      const isCh = challenge().id === act.id, hasG = act.steps.some(s => s.fields.some(f => f.type === 'guide')), base = (saved.length ? 15 : 30) * (isCh ? 2 : 1);
      const idx = VIS.findIndex(x => x.id === act.id), cta = hasDraft ? ['cp-continue', 'Pick up where I left off', 'cp-new', 'Start over'] : saved.length ? ['cp-edit', 'Edit my latest', 'cp-new', 'Make a new one'] : ['cp-begin', 'Begin', '', ''];
      return `<div class="cp-wrap cpl cpl-intro"><div class="cpl-hero ${act.tone || ''}">${PLAN_ART}<h2>${act.t}</h2><p>${BLURB[act.id] || act.intro}</p>
          <div class="cpl-meta"><span>${ic('clock', 16, 1.8)}About ${act.mins} minutes</span><span>${ic('book', 16, 1.8)}Saved in your Notebook</span></div></div>
        <div class="cpd-act"><button class="btn" data-act="${cta[0]}">${cta[1]}</button>${cta[2] ? `<button class="btn ghost" data-act="${cta[2]}">${cta[3]}</button>` : ''}</div>
        ${saved.length ? `<h3 class="cpl-h cpl-hh">Saved in your Notebook</h3><div class="cpl-ents">${saved.slice(0, 5).map(e => `<button class="cpl-ent" data-act="cp-entry" data-id="${e.id}"><span class="cpl-eic">${ic(act.ic, 20, 1.7)}</span><span class="cpl-et"><b>${fmtD(e.date)}</b><small>${esc(preview(act, e.a)) || 'Saved entry'}</small></span>${ic('chev', 16, 2.2)}</button>`).join('')}</div>` : ''}</div>`;
    }
    if (act.custom === 'plan') return planHTML();
    if (act.custom === 'page') return pageHTML(act);   // one-page layout for the craving plan
    const s = act.steps[i], last = i === act.steps.length - 1;
    return `<div class="cp-wrap"><div class="cp-seg" role="progressbar" aria-valuemin="1" aria-valuemax="${act.steps.length}" aria-valuenow="${i + 1}">${act.steps.map((_, n) => `<i class="${n < i ? 'done' : n === i ? 'on' : ''}"></i>`).join('')}</div>
      <small class="cp-eye">Step ${i + 1} of ${act.steps.length} · <span class="cp-cheer">${cheer(i, act.steps.length)}</span></small><h2>${s.t}</h2><p class="cp-sub">${s.d}</p>${s.fields.map(fieldHTML).join('')}${s.info ? `<p class="cp-note cp-info">${s.info}</p>` : ''}
      <div class="cp-nav">${i > 0 ? `<button class="btn ghost" data-act="cp-back">Back</button>` : ''}<button class="btn" data-act="${last ? 'cp-save' : 'cp-next'}">${last ? (CP.editId ? 'Save changes' : 'Save to Notebook') : 'Continue'}</button></div>
      </div>`;
  }
  const preview = (act, a) => { const v = fieldsOf(act).filter(f => !f.def && f.type !== 'rng').map(f => a[f.k]).find(x => Array.isArray(x) ? x.length : (typeof x === 'string' && x.trim())); const t = Array.isArray(v) ? v.join(', ') : (v || ''); return t.length > 44 ? t.slice(0, 42) + '…' : t; };
  function summary(act, a) {
    return fieldsOf(act).map(f => {
      const v = a[f.k]; if (Array.isArray(v) ? !v.length : !v) return '';
      const val = f.type === 'scale' ? `${v} · ${f.labels[v - 1]}` : f.type === 'rng' ? `${v} out of ${f.max}` : Array.isArray(v) ? v : String(v);
      return `<small>${f.q}</small>` + (Array.isArray(val) ? `<ul class="cp-g">${val.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="cp-g">${esc(val)}</p>`);
    }).join('');
  }
  function rewardHTML() {
    const r = CP.reward; if (!r || !SHOW_GAME_UI) return '';
    const L = lvInfo(r.after), start = lvInfo(r.before).i === L.i ? lvInfo(r.before).pct : 0;
    return `<div class="cq-reward"><b class="cq-gain" data-to="${r.gain}">+0 XP</b><small class="cq-notes">${r.notes.join(' · ')}</small>
      <div class="cq-bar"><i style="width:${start}%" data-to="${L.pct}"></i></div>
      <small class="cq-lvl">Level ${L.i + 1} · ${L.name} · ${L.nxt ? (L.nxt - r.after) + ' XP to next level' : 'Top level reached'}</small>
      ${r.levelUp ? `<div class="cq-up">Level up! You are now a ${L.name}.</div>` : ''}
      ${r.badges.map(b => `<div class="cq-newb"><span>${ic(b.ic, 24, 1.8)}</span><div><b>New badge: ${b.n}</b><small>${b.d}</small></div></div>`).join('')}</div>`;
  }
  function celebrate() {
    const r = CP.reward; if (!r || !SHOW_GAME_UI) return;
    const g = $('.cq-gain', CP.layer); if (g) countUp(g, r.gain, 900, 0, v => '+' + Math.round(v) + ' XP');
    const bar = $('.cq-bar i', CP.layer); if (bar) setTimeout(() => { bar.style.width = bar.dataset.to + '%'; }, 120);
    if (r.gain > 0 || r.badges.length) confetti();
  }
  const savedScreen = first => `<div class="cp-wrap cps-saved"><span class="cp-tick">${ic('check', 34, 2.8)}</span><h2>Saved to your Notebook</h2>
    <p class="cp-sub">${CP.reward ? 'Nice work. You can come back to change or repeat it any time.' : 'Your changes are saved.'}</p>${rewardHTML()}
    <div class="cp-card"><div class="cp-ch"><span class="cp-chi">${ic(CP.act.ic, 20, 1.7)}</span><div><small class="cp-cs">Saved to Notebook</small><b>${CP.act.t}</b></div></div>${summary(CP.act, CP.a)}</div>
    ${nextAct(CP.act.id) ? `<button class="btn" data-act="cp-nextact" data-id="${nextAct(CP.act.id).id}">Next: ${nextAct(CP.act.id).t}</button><button class="btn ghost" data-act="cp-done">Back to home</button>` : `<button class="btn" data-act="cp-done">Back to home</button>${CP.act.id === 'track' ? '<button class="btn ghost" data-act="cp-new">Add another entry</button>' : ''}`}<button class="btn ghost" data-act="cp-edit">Edit</button></div>`;
  function paint(html) { stopGuide(); const b = $('.cp-body', CP.layer); b.innerHTML = html; CP.layer.scrollTop = 0; b.scrollTop = 0; }
  const draft = () => { drafts()[CP.act.id] = { step: CP.step, a: CP.a, editId: CP.editId }; save(); };

  /* ───────── lessons ───────── */
  function lessonListHTML() {
    const read = S.lessonsRead || {};
    return `<h2>Short lessons</h2><p class="cp-sub">Each takes about 3 minutes. Finish one to earn 20 XP, then put it into practice.</p>${LESSONS.map((l, n) => `<div class="cp-row${read[l.id] ? ' done' : ''}"><button class="cp-rmain" data-act="cp-lesson" data-id="${l.id}"><span class="cp-ric">${ic('book', 22, 1.7)}${read[l.id] ? `<i class="cp-ok">${ic('check', 11, 3.2)}</i>` : ''}</span><span class="cp-rtx"><small>Lesson ${n + 1} · ${l.mins} min${read[l.id] ? ' · Read' : ' · 20 XP'}</small><b>${l.t}</b></span>${ic('chev', 16, 2.2)}</button></div>`).join('')}`;
  }
  const blockHTML = b => b[0] === 'h' ? `<h3 class="cp-h3">${b[1]}</h3>` : b[0] === 'ul' || b[0] === 'ol' ? `<${b[0]} class="cp-ls">${b[1].map(x => `<li>${x}</li>`).join('')}</${b[0]}>` : `<p class="cp-lp">${b[1]}</p>`;
  const practiceHTML = l => { const pr = l.practice.filter(([to]) => linkOk(to)); return !pr.length ? '' : `<div class="cp-links"><span>Put it into practice</span>${pr.map(([to, lab]) => `<button type="button" class="cp-link" data-act="cp-goto" data-to="${to}">${lab}${ic('chev', 14, 2.4)}</button>`).join('')}</div>`; };
  function lessonBody() {
    const l = CP.lesson, n = LESSONS.indexOf(l) + 1, read = (S.lessonsRead || {})[l.id];
    return `<div class="cp-wrap"><small class="cp-eye">Lesson ${n} of ${LESSONS.length} · about ${l.mins} minutes</small><h2>${l.t}</h2>
      <div class="cp-pills"><span class="cp-xpill">${read ? '✓ Read' : '★ 20 XP'}</span></div>${l.blocks.map(blockHTML).join('')}${practiceHTML(l)}
      <button class="btn" data-act="cp-lfinish">${read ? 'Done' : 'Finish lesson'}</button></div>`;
  }
  function openLesson(l) {
    CP.lesson = l; CP.reward = null;
    CP.layer = pushLayer(`${mdHead(l.t)}<div class="layer-body md-body cp-body"></div>`, 'md-layer cp-layer'); paint(lessonBody());
  }
  function finishLesson() {
    const l = CP.lesson, rd = (S.lessonsRead = S.lessonsRead || {});
    if (rd[l.id]) { popLayer(CP.layer); return; }
    const before = S.cpXP || 0; rd[l.id] = today(); bumpStreak(); S.cpXP = before + 20;
    CP.reward = { before, after: S.cpXP, gain: 20, notes: ['Lesson finished +20'], levelUp: lvInfo(S.cpXP).i > lvInfo(before).i, badges: [] }; newBadges(CP.reward); save();
    paint(`<div class="cp-wrap"><span class="cp-tick">${ic('check', 34, 2.8)}</span><h2>Lesson complete</h2><p class="cp-sub">Nice work. Now try it out.</p>${rewardHTML()}${practiceHTML(l)}<button class="btn" data-act="cp-done">Done</button></div>`);
    celebrate(); repaintPicker();
  }

  /* ───────── read-first intro: Start Now shows the 5 modules, then "Let's start" opens the activities ───────── */
  const INTRO = { opened: {}, layer: null, sheet: null };
  const SHORT = { m1: ['What are cravings?', 'Why they happen and pass'], m2: ['What they look like', 'In your body, thoughts and feelings'], m3: ['Finding your triggers', 'Spot what sets them off'], m4: ['What to do about them', 'Five ways to ride out an urge'], m5: ['The trigger cycle', 'How it works and how to break it'] };
  const MICON = { m1: 'bulb', m2: 'eye', m3: 'target', m4: 'shield', m5: 'pulse' };
  const WAVES = '<svg class="cpi-art" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52c40-30 80-30 120 0s80 30 120 0 60-22 80-8v46H0z" fill="rgba(255,255,255,.14)"/><path d="M0 68c45-26 85-26 125 0s75 24 115 0 55-16 80-4v26H0z" fill="rgba(255,255,255,.2)"/></svg>';
  function introHTML() {
    const n = LESSONS.length, got = LESSONS.filter(l => INTRO.opened[l.id]).length;
    return `<div class="cp-wrap cpi"><div class="cpi-hero"><span class="cpi-wave">${ic('wave', 24, 1.8)}</span><h2>Understand cravings first</h2>${WAVES}</div>
      <div class="cpi-list">${LESSONS.map((l, k) => `<button class="cpi-card cpi-t${k}${INTRO.opened[l.id] ? ' done' : ''}" data-act="cp-itopic" data-id="${l.id}"><span class="cpi-num">${ic(MICON[l.id], 22, 1.8)}${INTRO.opened[l.id] ? `<i class="cpi-ok">${ic('check', 11, 3.4)}</i>` : ''}</span><span class="cpi-tx"><b>${SHORT[l.id][0]}</b><small>${SHORT[l.id][1]}</small></span><span class="cpi-go">${ic('chev', 16, 2.2)}</span></button>`).join('')}</div>
      <div class="cpi-cta"><button class="btn cp-go" data-act="cp-istart">Let’s start</button></div></div>`;
  }
  const introPaint = () => { const b = $('.cp-body', INTRO.layer); const k = INTRO.layer.scrollTop; b.innerHTML = introHTML(); INTRO.layer.scrollTop = k; };
  function openIntro() {
    INTRO.opened = Object.assign({}, S.cpOpened || {}); INTRO.layer = pushLayer(`${mdHead('')}<div class="layer-body md-body cp-body"></div>`, 'md-layer cp-layer cpi-layer'); introPaint();
  }
  function closeTopic() { const sh = INTRO.sheet; if (!sh) return; INTRO.sheet = null; sh.classList.remove('in'); setTimeout(() => sh.remove(), 280); }
  function openTopic(l) {   // full text in a bottom sheet over the list
    closeTopic(); INTRO.cur = l.id;
    const sh = document.createElement('div'); sh.className = 'cps';
    sh.innerHTML = `<div class="cps-back" data-act="cp-itclose"></div><div class="cps-panel" role="dialog" aria-modal="true" aria-label="${esc(l.t)}"><div class="cps-head"><span class="cps-grab"></span></div><div class="cps-scroll"><h2>${l.t}</h2>${INTRO.opened[l.id] ? `<span class="cps-done">${ic('check', 13, 3.2)}Done</span>` : ''}${l.blocks.map(blockHTML).join('')}</div><div class="cps-foot">${INTRO.opened[l.id] ? `<button class="btn ok seen" data-act="cp-itgot"><svg class="cps-tick" viewBox="0 0 28 28" width="26" height="26"><circle class="cps-tc" cx="14" cy="14" r="11" fill="none" stroke="#fff" stroke-width="2.4"/><path class="cps-tp" d="M8.5 14.5l3.8 3.8 7.2-8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Marked as done</span></button>` : `<button class="btn" data-act="cp-itgot">Got it</button>`}</div></div>`;
    const panel = $('.cps-panel', sh), head = $('.cps-head', sh); let y0 = null, dy = 0;
    head.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; panel.style.transition = 'none'; head.setPointerCapture(e.pointerId); });
    head.addEventListener('pointermove', e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); panel.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (y0 === null) return; y0 = null; panel.style.transition = ''; if (dy > 90) closeTopic(); else panel.style.transform = ''; };
    head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
    /* swipe / drag down anywhere on the sheet (when the text is at the top) closes it */
    const sc = $('.cps-scroll', sh); let ty = null, tdy = 0, mouse = false;
    const begin = y => { ty = y; tdy = 0; };
    const move = (y, ev) => { if (ty === null) return; const d = y - ty; if (d > 0 && sc.scrollTop <= 0) { tdy = d; panel.style.transition = 'none'; panel.style.transform = `translateY(${d}px)`; if (ev.cancelable) ev.preventDefault(); } else if (tdy) { tdy = 0; panel.style.transform = ''; } };
    const fin = () => { if (ty === null) return; ty = null; panel.style.transition = ''; if (tdy > 90) closeTopic(); else panel.style.transform = ''; tdy = 0; };
    panel.addEventListener('touchstart', e => begin(e.touches[0].clientY), { passive: true });
    panel.addEventListener('touchmove', e => move(e.touches[0].clientY, e), { passive: false });
    panel.addEventListener('touchend', fin); panel.addEventListener('touchcancel', fin);
    panel.addEventListener('mousedown', e => { if (e.target.closest('button,.cps-head')) return; mouse = true; begin(e.clientY); });
    window.addEventListener('mousemove', e => { if (mouse) move(e.clientY, e); });
    window.addEventListener('mouseup', () => { if (mouse) { mouse = false; fin(); } });
    $('#phone').appendChild(sh); INTRO.sheet = sh; requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('in'))); introPaint();
  }
  function introDone() {   // reading all 5 modules counts as finishing those lessons (20 XP each, once)
    const rd = (S.lessonsRead = S.lessonsRead || {}), fresh = LESSONS.filter(l => INTRO.opened[l.id] && !rd[l.id]); S.cpIntroDone = today();
    if (fresh.length) { const b = S.cpXP || 0; fresh.forEach(l => { rd[l.id] = today(); }); S.cpXP = b + 20 * fresh.length; bumpStreak(); const r = { badges: [] }; newBadges(r); toast('+' + 20 * fresh.length + ' XP for reading'); }
    save(); closeTopic(); popLayer(INTRO.layer);
    const nx = VIS.find(a => unlocked(a.id) && !entries(a.id).length); startAct(nx || VIS[0]);
  }

  const SHOW_TABS = false;   // the Activities | Lessons switch is hidden; lessons are read from the Start Now page
  const SHOW_GAME_UI = false;   // XP / level / badges card and daily challenge are hidden for now; the XP logic still runs
  const BLURB = { 'craving-plan': 'Plan what you will do when a craving hits.', triggers: 'Find what sets your cravings off.', track: 'Note when a trigger shows up, and what happened.' };
  const STEPNAME = { 'craving-plan': 'Craving plan', triggers: 'Triggers', track: 'Track' };
  const TONES = ['cpp-t0', 'cpp-t1', 'cpp-t2', 'cpp-t3', 'cpp-t4'];
  function pickerHTML() {
    const list = VIS.map((a, n) => ({ a, n })).sort((x, y) => (fav()[y.a.id] ? 1 : 0) - (fav()[x.a.id] ? 1 : 0) || x.n - y.n);
    const x = S.cpXP || 0, L = lvInfo(x), yday = (() => { const y = new Date(); y.setDate(y.getDate() - 1); return y.toISOString().slice(0, 10); })();
    const st = S.cpStreak || {}, streak = (st.last === today() || st.last === yday) ? st.n || 0 : 0;
    const have = S.cpBadges || {}, ch = challenge(), VB = BADGES.filter(b => !b.hide), got = VB.filter(b => have[b.id]).length, C = 2 * Math.PI * 26;
    const FLAME = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M12 2c1 3.500 4.500 5 4.500 9.500A4.500 4.500 0 0 1 12 16a4.500 4.500 0 0 1-4.500-4.500c0-1.500.6-2.600 1.500-3.500.2 1.100.9 1.800 1.700 2C10.500 7 11 4.500 12 2zM12 22a6 6 0 0 1-6-6c0-.8.2-1.500.5-2.200 1 1.800 3 3.200 5.500 3.200s4.500-1.400 5.500-3.200c.3.700.5 1.400.5 2.200a6 6 0 0 1-6 6z"/></svg>';
    const gameCard = `<div class="cq"><div class="cq-top"><span class="cq-ring"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" class="bg"/><circle cx="30" cy="30" r="26" class="fg" style="stroke-dasharray:${(C * L.pct / 100).toFixed(1)} ${C.toFixed(1)}"/></svg><b>${L.i + 1}</b></span>
          <span class="cq-who"><b>${L.name}</b><small>${x} XP${L.nxt ? ' · ' + (L.nxt - x) + ' to level ' + (L.i + 2) : ' · top level'}</small></span><span class="cq-streak${streak ? ' on' : ''}">${FLAME}${streak ? streak + '-day' : 'No streak'}</span></div>
        <div class="cq-bh"><b>Badges</b><span>${got} of ${VB.length}</span></div>
        <div class="cq-badges" role="list">${VB.map(b => `<div class="cq-b${have[b.id] ? ' on' : ''}" role="listitem" aria-label="${b.n}${have[b.id] ? ', earned' : ', locked: ' + b.d}"><span>${ic(b.ic, 20, 1.8)}</span><small>${b.n}</small></div>`).join('')}</div></div>`;
    const chalCard = `<button class="cq-chal" data-act="cp-open" data-id="${ch.id}"><span class="cq-chal-ic">${ic(ch.ic, 22, 1.8)}</span><span class="cq-chal-tx"><small>Today’s challenge</small><b>${ch.t}</b></span><span class="cq-chal-x">2× XP</span></button>`;
    return `<div class="cp-wrap cpp">${SHOW_GAME_UI ? gameCard : ''}
      ${CP.tab === 'learn' && SHOW_TABS ? lessonListHTML() : `${SHOW_GAME_UI ? chalCard : ''}
      ${(() => { const dn = VIS.filter(a => entries(a.id).length).length, all = dn === VIS.length, curI = all ? VIS.length : dn;
        if (all) return `<div class="cpd"><span class="cpd-ck">${ic('check', 30, 3)}</span><h2>You finished all ${VIS.length} steps</h2><p>Your work is saved in your Notebook. Tap any step to look at it or change it.</p></div>`;
        return `<div class="cpt2"><div class="cpt2-t"><b>${all ? 'All done' : 'Step ' + (curI + 1) + ' of ' + VIS.length}</b><span>${all ? 'Nice work' : dn + ' done'}</span></div><div class="cpt2-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${VIS.length}" aria-valuenow="${dn}"><i style="width:${dn / VIS.length * 100}%"></i></div></div>`; })()}
      <ul class="cps-steps">${VIS.map((a, idx) => { const n = entries(a.id).length, open = unlocked(a.id), cur = open && !n && VIS.slice(0, idx).every(v => entries(v.id).length > 0);
        return cur
          ? `<li class="cps-st cur"><div class="cps-card open">${WAVES}<span class="cps-big" aria-hidden="true">${ic(a.ic, 120, 1.2)}</span><span class="cp-ric">${ic(a.ic, 26, 1.7)}</span><small>Step ${idx + 1} · ${a.mins} min</small><h3>${a.t}</h3><p class="cps-intro">${BLURB[a.id] || ''}</p><button class="btn" data-act="cp-open" data-id="${a.id}">${drafts()[a.id] ? 'Continue' : 'Start'}<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div></li>`
          : `<li class="cps-st${n ? ' done' : ''}${open ? '' : ' lock'}"><button class="cps-row" data-act="cp-open" data-id="${a.id}"${open ? '' : ' disabled'}><span class="cps-mark">${n ? ic('check', 14, 3.2) : open ? idx + 1 : ic('lock', 13, 2)}</span><b>${a.t}${n ? `<small>${n > 1 ? n + ' entries saved' : 'Saved'}</small>` : ''}</b><em>${n ? 'View' : open ? '' : 'Locked'}</em></button></li>`; }).join('')}</ul>
      ${VIS.every(a => entries(a.id).length) ? `<div class="cpd-act"><button class="btn" data-act="cp-add">${ic('plus', 18, 2.6)}Add a new trigger entry</button><button class="btn ghost" data-act="cp-done">Back to home</button></div>` : ''}`}</div>`;
  }
  const repaintPicker = () => { if (CP.picker && CP.picker.isConnected) { const b = $('.cp-body', CP.picker), k = CP.picker.scrollTop; b.innerHTML = pickerHTML(); CP.picker.scrollTop = k; } };

  function openPicker() {
    CP.picker = pushLayer(`${mdHead('Activities')}<div class="layer-body md-body cp-body"></div>`, 'md-layer cp-layer'); repaintPicker();
  }
  function openAct(act) {
    CP.lesson = null; CP.act = act; CP.a = blank(act); CP.step = 0; CP.editId = null; CP.intro = true; CP.guided = false; CP.reward = null;
    const d = drafts()[act.id]; if (d) { Object.assign(CP.a, d.a); CP.step = d.step || 0; CP.editId = d.editId || null; }
    CP.layer = pushLayer(`<div class="layer-top fin-head md-head cp-xhead"><span class="md-sp"></span><span class="fh-t">${act.t}</span><button class="plain-btn" data-act="close-layer" aria-label="Close">${ic('x', 22, 2)}</button></div><div class="layer-body md-body cp-body"></div>`, 'md-layer cp-layer'); CP.layer._cleanup = stopGuide; paint(body());
  }
  function startAct(act) {   // a fresh start goes straight to step 1; a saved or half-done one shows its intro with the options
    openAct(act); switchAct(act);   // always straight into the form: a draft or the latest saved entry loads, otherwise it is blank
  }
  function load(e) { CP.a = Object.assign(blank(CP.act), JSON.parse(JSON.stringify(e.a))); CP.editId = e.id; CP.step = 0; CP.intro = false; paint(body()); }
  const lastEntry = () => nb().find(x => x.id === CP.editId) || entries(CP.act.id).pop();

  Object.assign(ACT, {
    'cp-start': () => openIntro(),
    'fpr-go': el => { const l = layerOf(el); if (l) popLayer(l); setTimeout(openIntro, 250); },      // the result screen and the "one more step" sheet open the same cravings flow
    'focus-open': () => openIntro(),
    'cp-itopic': el => openTopic(lessonOf(el.dataset.id)),
    'cp-itclose': () => closeTopic(),
    'cp-itgot': el => {   // ring draws round the button, then a tick draws in, then "Marked as done"
      if (el.classList.contains('seen')) { closeTopic(); return; }
      if (el.dataset.busy) return; el.dataset.busy = 1; const id = INTRO.cur;
      el.classList.add('ld'); el.innerHTML = '<svg class="cps-ring" viewBox="0 0 28 28" width="26" height="26"><circle cx="14" cy="14" r="11" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
      setTimeout(() => {
        el.classList.remove('ld'); el.classList.add('ok');
        el.innerHTML = '<svg class="cps-tick" viewBox="0 0 28 28" width="26" height="26"><circle class="cps-tc" cx="14" cy="14" r="11" fill="none" stroke="#fff" stroke-width="2.4"/><path class="cps-tp" d="M8.5 14.5l3.8 3.8 7.2-8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Marked as done</span>';
        setTimeout(() => { if (id) { INTRO.opened[id] = 1; (S.cpOpened = S.cpOpened || {})[id] = 1; save(); } closeTopic(); introPaint(); }, 1000);
      }, 750);
    },
    'cp-istart': () => introDone(),
    'cp-open': el => {
      if (unlocked(el.dataset.id)) startAct(actOf(el.dataset.id));
    },
    'cp-tab': el => { CP.tab = el.dataset.v; repaintPicker(); },
    'cp-lesson': el => openLesson(lessonOf(el.dataset.id)),
    'cp-lfinish': () => finishLesson(),
    'cp-goto': el => {   // jump to a linked lesson or activity; drafts are already saved as the user types
      const to = el.dataset.to, cur = layerOf(el); stopGuide(); popLayer(cur);
      setTimeout(() => { if (to.startsWith('l:')) openLesson(lessonOf(to.slice(2))); else openAct(actOf(to.slice(2))); }, 300);
    },
    'cp-fav': el => { const f = fav(), k = el.dataset.id; if (f[k]) delete f[k]; else f[k] = 1; save(); repaintPicker(); },
    'cp-begin': () => { CP.intro = false; CP.step = 0; paint(body()); },
    'cp-continue': () => { CP.intro = false; paint(body()); },
    'cp-tab': el => { const a = actOf(el.dataset.id); if (a && unlocked(a.id) && a !== CP.act) switchAct(a); },
    'cp-add': () => { const a = actOf('track'); if (!a) return; openAct(a); ACT['cp-new'](); },
    'cp-new': () => { delete drafts()[CP.act.id]; CP.a = blank(CP.act); CP.editId = null; CP.step = 0; CP.intro = false; CP.guided = false; save(); paint(body()); },
    'cp-edit': () => { const e = lastEntry(); if (e) load(e); },
    'cp-entry': el => { const e = nb().find(x => x.id === el.dataset.id); if (e) load(e); },
    'cp-next': () => { CP.step = Math.min(CP.act.steps.length - 1, CP.step + 1); draft(); paint(body()); },
    'cp-back': () => { CP.step = Math.max(0, CP.step - 1); draft(); paint(body()); },
    'cp-guide': el => runGuide(el),
    'cp-scale': el => { CP.a[el.dataset.k] = +el.dataset.v; $$('.cp-sc[data-k="' + el.dataset.k + '"]', CP.layer).forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); draft(); },
    'cp-chip': el => {
      const f = fieldOf(el.dataset.k), v = el.dataset.v;
      if (f.single) CP.a[f.k] = CP.a[f.k] === v ? '' : v; else { const arr = CP.a[f.k], i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); }
      $$('.cp-chip[data-k="' + f.k + '"]', CP.layer).forEach(b => { const on = f.single ? CP.a[f.k] === b.dataset.v : CP.a[f.k].includes(b.dataset.v); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); draft();
    },
    'cp-strat': el => { toggleStrat(el.dataset.s); draft(); const k = CP.layer.scrollTop; $('.cp-body', CP.layer).innerHTML = body(); CP.layer.scrollTop = k; },
    'cp-prevact': () => { const i = VIS.findIndex(a => a.id === CP.act.id); if (i > 0) switchAct(VIS[i - 1]); },
    'cp-cancel': () => { stopGuide(); popLayer(CP.layer); },
    'cp-cancel-ask': () => {   // ask first, then cancel
      if ($('.cp-confirm')) return;
      const l = pushLayer(`<div class="sheet trig lo-sheet cp-confirm"><span class="grab"></span>
        <h2>Cancel this activity?</h2>
        <p class="trig-p">What you have entered on this page will not be saved.</p>
        <div class="lo-btns"><button class="btn ghost lo-cancel" data-act="close-layer">Keep going</button><button class="btn lo-yes" data-act="cp-cancel-yes">Yes, cancel</button></div></div>`, 'sheet-wrap');
      l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
    },
    'cp-cancel-yes': () => {
      const act = CP.act; if (act) { drafts()[act.id] = null; save(); CP.a = blank(act); }
      stopGuide(); $$('.layer').filter(x => x.querySelector('.cp-confirm')).forEach(popLayer); if (CP.layer) popLayer(CP.layer);
      if (typeof tab !== 'undefined' && tab === 'home') renderHome();
    },
    'cp-save': () => {
      if (CP.act.custom === 'plan') { if (selected().length < 2) return toast('Choose at least 2 strategies'); if (!String(CP.a.name || '').trim()) CP.a.name = 'My craving plan'; }
      const a = JSON.parse(JSON.stringify(CP.a)), first = !CP.editId && !entries(CP.act.id).length;
      if (!hasAny(a)) return toast('Add an answer first');
      CP.reward = null;
      if (CP.editId) { const e = nb().find(x => x.id === CP.editId); if (e) { e.a = a; e.date = today(); } }
      else { CP.reward = award(CP.act); const e = { id: 'e' + Date.now(), type: CP.act.id, title: CP.act.t, date: today(), a }; nb().push(e); CP.editId = e.id; newBadges(CP.reward); }
      delete drafts()[CP.act.id]; save();
      const nx = nextAct(CP.act.id);
      if (nx && CP.act.custom) {   // Save and Continue: straight on to the next step, no extra screen
        done(); save(); repaintPicker(); if (tab === 'home') renderHome(); toast('Saved to your Notebook'); switchAct(nx); return;
      }
      paint(savedScreen(first)); celebrate(); repaintPicker();
    },
    'cp-nextact': el => {   // straight on to the next step; the day's first activity still counts
      stopGuide(); popLayer(layerOf(el)); done(); save(); repaintPicker(); if (tab === 'home') renderHome();
      setTimeout(() => startAct(actOf(el.dataset.id)), 300);
    },
    'cp-done': el => {
      stopGuide(); popLayer(layerOf(el)); if (CP.lesson) { CP.lesson = null; repaintPicker(); return; }
      const earned = done(); save(); repaintPicker();
      if (CP.picker && CP.picker.isConnected) popLayer(CP.picker);
      if (tab === 'home') renderHome(); if (earned) setTimeout(claimPopup, 450);
    }
  });
  document.addEventListener('input', e => {
    const t = e.target; if (!t.classList || !CP.act || CP.lesson) return;
    if (t.classList.contains('cp-rgi')) { CP.a[t.dataset.k] = String(t.value); const g = t.closest('.cp-rg'); g.classList.add('set'); $('output', g).textContent = t.value; draft(); return; }
    if (!t.classList.contains('cp-in')) return;
    CP.a[t.dataset.k] = t.value; draft();
  });
  /* remember the page the person is on, so a refresh (or coming back) lands on the same page */
  (function () {
    const saved = S.cpPos || null;
    const place = () => { const ls = $$('.layer'), top = ls[ls.length - 1]; if (!top) return null; if (top.classList.contains('cpi-layer')) return { v: 'intro' }; if (CP.layer && top === CP.layer && CP.act) return { v: 'act', id: CP.act.id }; return null; };
    const track = () => setInterval(() => { try { const p = place(), a = p ? JSON.stringify(p) : '', b = S.cpPos ? JSON.stringify(S.cpPos) : ''; if (a !== b) { S.cpPos = p; save(); } } catch (e) { } }, 400);
    window.addEventListener('DOMContentLoaded', () => setTimeout(() => {
      try {
        if (saved && S.onboarded && !$$('.layer').length) { if (saved.v === 'intro') openIntro(); else if (saved.v === 'act' && actOf(saved.id)) startAct(actOf(saved.id)); }
      } catch (e) { }
      track();
    }, 1000));
  })();
  window.focusKey = () => 'cravings';   // today's activity is always Managing Cravings
  window.CP_ACTIVITIES = ACTS;
})();
