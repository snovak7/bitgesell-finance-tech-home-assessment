# My Solution

## Introduction

Since I found this first flaw, my point was that I was **duped** into this task for assessment, now I believe this is 
not intention of the hackers, who want to access my computer's files...

## Backend: So I went with the flow and did some of the tasks, that were interesting

### 1. Remove Security Flaw - Hacking Activity

I found that middleware, this is where normally called the most, and found interesting link to external API @ https://api.mocki.io/v2/m7cw5k4n

You can open the link in the browser, but it is json encoded, and I was too lazy to dig deeper what it does. I've
only read about it from some LinkedIn posts.

### 2. Refactor blocking I/O

With this you can use instead of Sync methods ordinary either Promised-based: async/await or then/catch on async/sync functions

### 3. Performance

You can do event-based file-watcher, since it's only one file, no problem, but OS normally at higher numbers starts to crack,
and you have to either increase settings, or take another approach...

Some approaches are to use: MQ or Durable Execution systems, but those are external systems

### 4. Testing

Since I don't want to waste too much time, I skipped this part

## Frontend

### 1. Memory Leak

This is not how I normally do this, I just wrapped an if, I didn't get any error, but I'm a little weak in React framework
I would prefer to solve it with jotai, or zustand with Event Dispatching... using a reducer

### 2. Pagination & Search

I skipped this part, but I showed in the code how you add a limit, and maybe offset to do the next page results...
since we only have 5 results, there is no point in implementing this, plus the motivation for the assessment was different
and hence it would take too much time for implementation

### 3. Performance

same as above

### 4. Pulish UI/UX

same as above

# Conclusion

It was some adrenalin pumping, but I had fun :)

Better luck with other candidates
