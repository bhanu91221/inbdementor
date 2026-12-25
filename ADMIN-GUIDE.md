# How to edit the website

The editing page is at **https://inbdementor.com/admin/**. It works in the browser on a laptop. There is nothing to install.

## First time: make a token

The token is a password that lets the editing page save to this repository. Only the owner of the repository can make one that is limited to this repository, so the owner makes it and gives it to Maleha privately.

1. Sign in to GitHub as the repository owner. Open [the token page](https://github.com/settings/personal-access-tokens/new).
2. **Token name:** `INBDE Mentor website`.
3. **Expiration:** 90 days is a good choice. Put a reminder in your calendar.
4. **Repository access:** choose **Only select repositories**, then `inbdementor`.
5. **Permissions:** add **Contents** and set it to **Read and write**. Leave everything else as it is.
6. Click **Generate token** and copy it. GitHub shows it only once.

Then, on Maleha's laptop:

1. Open https://inbdementor.com/admin/.
2. Click **Sign In Using Access Token**, paste the token, and click **Sign In**.

The browser remembers the token, so this is needed only once until it expires.

## Add a daily question

1. Click **Daily questions**, then **New**.
2. Fill in the title, the question, the answer choices, the correct letter and the explanation. The date is today unless you change it.
3. Click **Save**.

The question is live in about a minute or two. It goes to the top of the Daily question page and to the home page. The one before it moves to "Earlier questions."

Write every question yourself. The JCNDE bans sharing questions remembered from the exam, in whole or in part.

## Add a testimonial

1. Ask the student for a few sentences, and for written permission to show them on the website. An email or message is enough. Keep it.
2. Click **Testimonials**, then **New**. Fill in their words, the name they want shown, and a short line about them.
3. Turn on **This is a real student and I have their written permission**, then click **Save**.

The section appears on the Home and Mentoring pages when there is at least one. Home shows the latest three. To take one down, turn the permission off or delete it.

Use only real words from real students. The [FTC rule on testimonials](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) bans made-up ones. If a student got something in return, such as a free session, say so in the line about them.

## Check the draft questions

Six questions and the study planner say "Draft" until Maleha checks them.

1. Open the question under **Daily questions** or **Practice cases**. The planner is under **Pages**, then **Free resources and planner**.
2. Read it and correct anything you want to change.
3. Turn on **I have checked this question** (or planner) and click **Save**.

## Change text, links and the photo

- **Pages** has the words of every page, the FAQ and the published papers.
- **Settings** has the booking link, the photo, the launch line and the message form.

There is no separate publish button. **Save** puts the change on the live site.

## Keep the token safe

- Don't send it by email or put it in a file in this repository. The repository is public.
- Use the editing page only on your own laptop. Sign out from the account menu if someone else will use it.
- If the laptop is lost or the token is seen by someone, [delete the token on GitHub](https://github.com/settings/personal-access-tokens). It stops working at once.

## Undo a change

Every save is kept in the repository's history on GitHub. Nothing is lost, and an older version can be brought back.
