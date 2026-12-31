"""Week 28, Prince Caspian Ch. 7-9. Day 1 is Sam's own story; day 4 uses Harriet Tubman, with facts from his week 22-23 essay and Freedom Train Ch. 14."""
from h import *
WHO = NELL; PATH = ['A disagreement', 'Do you remember…', 'One sentence of proof', 'A good leader']; DAY_STEP = {1: 0, 4: 3}; PATH_LABEL = 'This week: write about leaders and choices'
DAYS = {
 1: D('When we couldn’t agree', 'tell about a time your group couldn’t agree',
  'Use one sentence with because, although, when or even though. For example: Although the pigs were brothers, they built three different houses. The word although gets you ready for a surprise.',
  'Sam tells about a family vote', 'We got a dog. My sister wanted to name him Pickles. I wanted Rocket. We voted.', [
   W('none', 'This is about the day my family tried to name our dog.'),
   T('highlight', 'You two sound like that council in Chapter 7. Can you put both ideas in one sentence?', 'My sister wanted to name him Pickles. I wanted Rocket.'),
   W('replace', 'Although my sister wanted to name him Pickles, I wanted Rocket.', 'My sister wanted to name him Pickles. I wanted Rocket.', 'Although my sister wanted to name him Pickles, I wanted Rocket.'),
   W('replace', 'And I’ll tell more about the vote. We voted three times because nobody would change their mind.', 'We voted.', 'We voted three times because nobody would change their mind. Now his name is Rocket Pickles.'),
   T('highlight', 'Because tells me why it took three votes. And I’d like to meet Rocket Pickles.', 'because nobody would change their mind')],
  'Now it’s your turn. Tell what happened to your group.',
  ASK('Which group will you write about?', ('My family', 'Good. What did each person want?'), ('A team or a class', 'Nice. Tell what you had to decide.'),
   ('My friends', 'Okay. Tell how you worked it out.'), ('I’m not sure yet', 'Think about picking a game, a movie or a snack. Who wanted what?')),
  'Try it together: find the complex sentence', 'Look for because, although, when or even though. Then tap one.',
  G('Which sentence tells why?', ('The hare lost because he stopped to nap.', True, 'Yes! Because joins what happened to the reason.'),
   ('The hare lost. He took a nap.', False, 'Those are two short sentences. Which word could join them?'), ('The hare and the tortoise raced.', False, 'That tells what they did. It doesn’t tell why.')),
  'Your turn: tell what happened', 'Think of your group. Then write 2 or 3 sentences.', [], '',
  ['I told what we couldn’t agree on.', 'I told what happened.', 'I used because, although, when or even though.'], 'In Lesson 28.4, you’ll write about what makes a good leader.', 'Write about your group in the box.'),
 4: D('What makes a good leader', 'make a claim about good leaders and prove it',
  'Claim, evidence, then what it shows. For example: A good builder plans ahead. The third pig chose bricks before the wolf came. This shows that planning can save your house.',
  'Sam writes about a leader', 'A good leader is good. Harriet Tubman was a good leader.', [
   W('none', 'I’m using Harriet Tubman, because I just wrote about her.'),
   T('highlight', 'That doesn’t tell me much. What does a good leader do?', 'A good leader is good.'),
   W('replace', 'A good leader takes the danger first.', 'A good leader is good.', 'A good leader takes the danger first.'),
   W('replace', 'Here’s my evidence. She checked the road alone because someone could have been waiting there.', 'Harriet Tubman was a good leader.', 'For example, Harriet Tubman left her group hiding and checked the road alone because someone could have been waiting there (Sterling, p. 97).'),
   W('type', 'One more, from Chapter 14. When she looked back on her trips, she could say, I never lost a passenger.', 'p. 97).', ' When she looked back on her trips, she could say, “I never lost a passenger” (Ch. 14).'),
   W('type', 'And what it shows. People follow a leader who goes first.', '(Ch. 14).', ' This shows that people will follow a leader who goes first.'),
   T('highlight', 'Your last sentence goes back to your claim. That’s how I know your evidence belongs here.', 'a leader who goes first')],
  'Now it’s your turn. Decide what a good leader does.',
  ASK('How will you find your claim?', ('Think of a leader I’d follow', 'Good. What does that person do? That’s your claim.'), ('Think of a leader who got it wrong', 'Smart. A good leader does the opposite.'),
   ('Look at my notes', 'Nice. Find two choices that have something in common.'), ('I’m not sure yet', 'Finish this out loud: I would follow someone who.')),
  'Try it together: find the evidence', 'Evidence is something that happened in the story. Tap one.',
  G('Claim: The tortoise is patient. Which sentence is evidence?', ('He kept walking, even when the hare was far ahead.', True, 'Yes! It’s something he did, and it proves he’s patient.'),
   ('The tortoise is very patient.', False, 'That’s the claim again. What did he do?'), ('Tortoises are my favorite animal.', False, 'That’s an opinion about tortoises. It doesn’t prove he’s patient.')),
  'Your turn: write about good leaders', 'Choose two moments from Chapters 7 to 9. Then write.', [('27.4', 'My comparison paragraph')], 'A paragraph you already wrote',
  ['My claim tells what a good leader does.', 'I gave 2 pieces of evidence from Chapters 7 to 9.', 'I told what my evidence shows.'], 'Next week, you’ll write about the theme.', 'Write your leadership paragraph in the box.', min=150),
}
