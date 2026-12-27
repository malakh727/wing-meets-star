---
type: "essay"
title: "Teaching a CNN to Read Direction Signs"
description: "I built a neural network from scratch to recognise ten traffic signs. Adding a grid to draw on taught me more about it than the accuracy score did."
date: "2026-12-27"
tags: ["AI", "machine-learning", "computing"]
draft: false
---

Take a 19×19 grid, draw the outline of a square one cell thick and two cells in from the edge, and show it to my traffic sign classifier. It will tell you the sign is "All directions", and that it is 100.0% sure.

It isn't a sign at all. And yet this is the same model that scores 93% on its test set.

Both of those facts are true, and the distance between them is the most useful thing I learned from building it.

## The Assignment

The project was for a university AI and machine learning course: classify ten traffic signs from tiny black-and-white images, 19 pixels on each side. The rule was that we could only use NumPy and PIL. No PyTorch, no TensorFlow, nothing that would do the interesting part for us.

So the network is written by hand, and it works in two halves.

**The first half looks for shapes.** Ten small 5×5 filters slide over the image, each one searching for something specific: a horizontal line, a vertical line, a diagonal, an edge, an L-shaped bend. In a normal convolutional network these filters are learned. Here I designed them myself, and they never change. What they find is reduced to 40 numbers.

**The second half makes the decision.** Those 40 numbers go into a small fully connected network, with one hidden layer of 128 neurons, which picks one of the ten signs. This is the only part that learns.

Designing the filters by hand means giving something up. The model can only ever see what I thought to look for. But it also means I can say exactly what each filter is for, which is rarely true of filters a network has learned.

## When Everything Was "Pass to the Right"

An early version had only 10 features and 800 training images. It reached about 95% on the images it had trained on, and 78.5% on the test set.

That gap has a name, _overfitting_, but the list of mistakes was more telling than the name. Closed Road was read as "Pass to the right". So was To the Right. So was To the Left. Of the first ten training mistakes it printed, seven had the same wrong answer.

A model that fails randomly needs more practice. A model that keeps giving the same wrong answer is telling you it can't see the difference. Ten numbers were not enough to describe ten signs.

The final version describes each image with 40 numbers instead of 10, and it trains on 1,520 images, all made by varying one drawing of each sign. It also uses dropout, which switches off a random fifth of the hidden neurons during training so the network can't lean too heavily on any of them.

Not every idea helped. Blurring the training images sounds like a sensible way to add variety, but at 19×19 a blur erases thin strokes altogether, and the results got worse. I took it out.

The final accuracy on the course's test set was **93%**.

## Then I Added a Drawing Grid

The assignment ended there. I wanted to add one thing it didn't ask for: a window with an empty grid, where you draw a sign yourself and the model tells you what it sees.

It shows two numbers with every answer:

- **Confidence** is how strongly the network prefers its answer over the other nine.
- **Similarity** is how much of your drawing overlaps the reference drawing of that sign.

It would be convenient if the two agreed. Often they don't.

![Three 19 by 19 drawings and what the model said about each. A shifted All directions sign: 99.1% sure and correct. A Turn Right sign: read as Turn Left, 97.2% sure. An empty square: read as All directions, 100.0% sure.](/assets/cnn-confidence.svg)

The first drawing is a real "All directions" sign that has been moved into a corner. The model gets it right with 99.1% confidence, although it overlaps the reference by only 10.6%. This is what I wanted: it recognises the sign even when the pixels don't line up.

The second is "Turn Right". The model says "Turn Left", and it is 97.2% sure.

The third is the empty square.

## What Confidence Actually Means

It's tempting to read "100% confident" as "certainly right". That isn't what the number says.

The network has ten possible answers and has to share 100% between them. There is no eleventh option for _"this isn't a sign"_. So when it sees something it has never seen before, it can't say so. It can only tell you which of the ten fits least badly.

> Confidence compares the answers the model has. It says nothing about whether the right answer is one of them.

Similarity doesn't solve this either. It is low for the empty square, but it's just as low for the shifted sign that the model got right. Neither number can be trusted alone. Together, they at least tell you when to look twice.

## Why the Drawing Grid Mattered

A test set asks the questions you already thought of. Every image in mine is one of the ten signs, because that is what a test set for this problem looks like.

A blank grid has no such manners. People will draw half a sign, or a sign in the corner, or a cat. Each one is a question the test set never asked, and drawing something wrong on purpose is the fastest way I know to find out what a model has really learned.

The accuracy score told me how often the model was right. The grid showed me how it behaves when it's wrong.

You can [try it in your browser](https://cnn-sign-demo.pages.dev/), where nothing you draw leaves the page, or [read the code](https://github.com/malakh727/cnn-predict-sign-direction). Start with the empty square.
