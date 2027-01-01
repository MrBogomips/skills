# When it fails only now and then

A run that passes proves nothing here. Measure before and after, and look for the condition behind the chance.

## Count

Repeat the smallest command that can fail and write down how many times it failed out of how many, with the
conditions. Go on until you have seen about five failures: a rate taken from one is a guess. To believe a fix,
in the same conditions, you need about three times the runs it takes on average to see one failure, all passing: if it
failed 1 time in 10, 30 in a row; if 1 in 100, 300. That still leaves about 1 chance in 20 of being wrong. When it
takes too long, provoke the failure first.

## Provoke it

Change one condition at a time and count again:

- the order of the tests, or one test alone;
- several copies at once, or a loaded machine;
- a pause added on purpose at the point you suspect, first on one side, then on the other: if the order of two events
  matters, one side makes it fail nearly every time and the other never;
- the seed, the time, the time zone, the language, an empty or an old cache.

A condition that makes it fail every time is the best reproduction, and its opposite is a good hint of the cause.

## Wait for the condition, not for a time

A test that sleeps for a fixed time fails on the day the machine is slower. Wait for the thing itself:
check for it often, up to a generous limit, and when the limit passes fail with a message that says what was missing.

A fixed time is right only when time is what you are testing: then write why that value. If the product itself waits a
fixed time for something that may take longer, the defect is in the product.

## Find the test that dirties the others

It passes alone and fails with the others: one of those that ran before leaves something behind. Keep the order,
run the first half of them and then the one that fails, then the second half; go on with the half that makes it fail,
until one is left. If neither half does, it takes more than one: drop a few at a time while it still fails. If it
fails only at times, repeat each half enough to trust a pass. Then look for what they share: a file, a variable, a
setting, a database, a module loaded once. Fix what leaves it dirty, a test or the product, not the test that
suffers. If it fails alone and passes with the others, it relies on something another test prepares.

## What is not a fix

Running it again until it passes, a longer wait, a skipped test. If the user wants one of these for now, call it a
stopgap and say that the cause is still there.
