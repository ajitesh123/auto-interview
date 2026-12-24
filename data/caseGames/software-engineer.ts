import type { CaseGame } from './types'

export const softwareEngineer: CaseGame[] = [
  {
    id: 'checkout-errors',
    type: 'Production incident',
    title: 'Checkout errors jumped to 6%. You are on call.',
    prompt:
      'You are the on-call engineer at an online store. At 2:00 pm an alert fires: errors on the checkout API went from 0.5% to 6%. The interviewer says: "Walk me through what you do."',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'There are 8 app servers. Each has a pool of 20 database connections.',
      'The database allows 200 connections in total.',
      'At the 2 pm peak each server handles 60 checkout requests a second, 480 in all.',
      'Errors stayed at 6% from the deploy at 1:55 pm until the rollback.',
    ],
    rounds: [
      {
        scene: 'The alert is one minute old.',
        q: 'What is your first move?',
        options: [
          {
            text: 'Restart all the app servers.',
            pts: 0,
            why: 'It may hide the problem for a few minutes and it wipes the state you need to see. You also do not know the cause.',
          },
          {
            text: 'Open the checkout code and look for bugs.',
            pts: 0,
            why: 'Customers are failing right now. Reading code is the slowest way to find what changed in the last ten minutes.',
          },
          {
            text: 'Check how wide it is and what changed in the last hour: deploys, config, traffic.',
            pts: 2,
            why: 'Most incidents follow a change. Scope and recent changes take two minutes and usually point at the cause.',
          },
        ],
      },
      {
        scene: 'The dashboard and the deploy log.',
        data: [
          { label: 'Deploy at 1:55 pm', value: 'order service, version 41' },
          { label: 'Errors', value: 'checkout only, on all 8 servers' },
          { label: 'Slowest 1% of requests', value: '300 ms → 4 seconds' },
          { label: 'Database connections in use', value: '160 of 160' },
        ],
        q: 'What do you do now?',
        options: [
          {
            text: 'Roll back to version 40 now. Find the cause after.',
            pts: 2,
            why: 'A deploy five minutes before the alert is the likely cause. Rollback is fast and safe, and the cause can wait.',
          },
          {
            text: 'Double each pool to 40 connections.',
            pts: 0,
            why: '8 × 40 is 320, above the database limit of 200. You could take the database down for every service.',
          },
          {
            text: 'Add more logging to version 41 and deploy again.',
            pts: 0,
            why: 'That keeps the broken version live while customers fail. You have enough to act on already.',
          },
        ],
      },
      {
        scene:
          'Rolled back at 2:07 pm. Errors are at 0.5% again. You read what version 41 changed.',
        data: [
          {
            label: 'Version 41',
            value: 'calls the loyalty points service inside the database transaction',
          },
          { label: 'Time a request holds a connection, before', value: '50 ms' },
          { label: 'Time a request holds a connection, version 41', value: '500 ms' },
        ],
        q: 'What is the root cause?',
        options: [
          {
            text: 'The loyalty service is slow. Ask that team to speed it up.',
            pts: 1,
            why: 'Partly true, but any network call can be slow. The mistake is holding a database connection while waiting for one.',
          },
          {
            text: 'Each request now holds a connection ten times longer. At peak a server needs 30 connections and has 20.',
            pts: 2,
            why: '60 requests a second × 0.5 seconds is 30 connections, where 60 × 0.05 was 3 before. Requests queued for a connection and timed out.',
          },
          {
            text: 'The database is too small.',
            pts: 0,
            why: 'The database was fine at 3 connections a server. The code change raised the need tenfold.',
          },
        ],
      },
      {
        scene: 'The interviewer asks: "How do you fix it, and stop it happening again?"',
        q: 'What do you propose?',
        options: [
          {
            text: 'Raise each pool to 25 and ship version 41 again.',
            pts: 1,
            why: '8 × 25 is 200, the full database limit, and a server still needs 30 at peak. It fails again with no room left.',
          },
          {
            text: 'Move the loyalty call outside the transaction with a short timeout. Alert at 80% pool use. Deploy to one server first.',
            pts: 2,
            why: 'The fix removes the cause. The alert would have fired before customers failed, and one server limits the damage to an eighth.',
          },
          {
            text: 'Ask everyone to review code more carefully.',
            pts: 0,
            why: 'The change looked harmless in review. You need a check that does not depend on someone noticing.',
          },
        ],
      },
    ],
    close:
      'Errors rose from 0.5% to 6% after version 41 went out. I rolled back 12 minutes after the deploy and errors recovered. About 19,000 more checkout requests failed than normal. Version 41 called the loyalty service inside the database transaction, so each request held a connection for 500 ms, not 50 ms. At peak a server needed 30 connections and had 20. The fix moves that call outside the transaction, adds a pool alert at 80%, and deploys to one server first.',
    lesson:
      'Stop the damage first by undoing the last change, then find the cause and add a check that catches it next time.',
  },
  {
    id: 'product-page-cache',
    type: 'System design',
    title: 'The product page is slow. Add a cache?',
    prompt:
      'You are a backend engineer at an online store. The product page API takes 400 ms and the database is at 85% CPU. The interviewer asks: "Would you add a cache? Talk me through the design."',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The API gets 2,000 reads a second and 5 writes a second.',
      'A cache hit takes 20 ms. A miss takes 400 ms because it goes to the database.',
    ],
    rounds: [
      {
        scene: 'You have the latency and the CPU number.',
        q: 'What do you ask first?',
        options: [
          {
            text: 'Which cache product does the company already use?',
            pts: 1,
            why: 'Worth knowing before you build. But it does not tell you whether a cache fits this problem.',
          },
          {
            text: 'How many reads are there per write, and how old can each piece of data be?',
            pts: 2,
            why: 'A cache pays off when reads far outnumber writes and slightly old data is fine. These two answers decide the design.',
          },
          {
            text: 'Can we buy a bigger database server?',
            pts: 0,
            why: 'It may buy time, but it costs more every month and leaves each request as slow as before.',
          },
        ],
      },
      {
        scene: 'The answers come back.',
        data: [
          { label: 'Reads to writes', value: '2,000 to 5 a second, 400 to 1' },
          { label: 'Name, photos, description', value: 'can be a few minutes old' },
          { label: 'Price', value: 'can be 60 seconds old on the page' },
          { label: 'Stock and price at checkout', value: 'must be exact' },
        ],
        q: 'Which design do you choose?',
        options: [
          {
            text: 'Cache each product for 60 seconds on the page. Read price and stock from the database at checkout.',
            pts: 2,
            why: 'Simple to build and to reason about. Data is never more than 60 seconds old, and money decisions never use the cache.',
          },
          {
            text: 'Cache everything with no expiry and clear the entry whenever a product changes.',
            pts: 1,
            why: 'Fresher on paper. But one missed clear leaves a wrong price up for ever, and every writer must remember to do it.',
          },
          {
            text: 'Cache the checkout too, so the whole flow is fast.',
            pts: 0,
            why: 'Stock and price must be exact at checkout. A 60-second-old stock count sells items you do not have.',
          },
        ],
      },
      {
        scene: 'You test the design. 90% of reads are served from the cache.',
        q: 'What is the new average response time, and the load on the database?',
        options: [
          {
            text: 'About 20 ms, and almost no database load.',
            pts: 0,
            why: 'That is the time for a hit only. One read in ten still takes 400 ms and goes to the database.',
          },
          {
            text: 'About 210 ms, halfway between a hit and a miss.',
            pts: 0,
            why: 'That treats hits and misses as equally common. Hits are nine in ten, so weight them that way.',
          },
          {
            text: 'About 58 ms, and database reads fall from 2,000 to 200 a second.',
            pts: 2,
            why: '0.9 × 20 + 0.1 × 400 = 18 + 40 = 58 ms. Only the 10% of misses reach the database: 200 a second.',
          },
        ],
      },
      {
        scene:
          'The interviewer adds: "During a sale one product gets 500 reads a second. Its cache entry expires."',
        q: 'What happens, and what do you do?',
        options: [
          {
            text: 'Nothing special. The first request refills the cache.',
            pts: 0,
            why: 'The refill takes 400 ms. In that time about 200 requests miss and all hit the database for the same product.',
          },
          {
            text: 'Let one request rebuild the entry while the rest get the old copy. Vary expiry times a little.',
            pts: 2,
            why: '500 a second × 0.4 seconds is 200 requests, and one rebuild replaces them all. Varied expiry stops many products expiring together.',
          },
          {
            text: 'Raise the expiry to one hour so it happens less often.',
            pts: 1,
            why: 'It happens 60 times less often and is just as bad each time. The price on the page can now be an hour old.',
          },
        ],
      },
    ],
    close:
      'Reads outnumber writes 400 to 1 and page data can be 60 seconds old, so a cache fits. I would cache each product for 60 seconds and read price and stock from the database at checkout. At a 90% hit rate the average falls from 400 ms to about 58 ms and database reads from 2,000 to 200 a second. For hot products, one request rebuilds an expired entry while the others get the old copy.',
    lesson:
      'Ask how old the data may be, do the hit-rate sums, and say what happens when the cache misses under load.',
  },
]
