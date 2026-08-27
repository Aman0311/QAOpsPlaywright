# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Visualtest.spec.js >> Visual
- Location: tests/Visualtest.spec.js:9:6

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  910605 pixels (ratio 0.99 of all image pixels) are different.

  Snapshot: landing.png

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4] [cursor=pointer]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5] [cursor=pointer]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10] [cursor=pointer]:
          - /url: https://mail.google.com/mail/&ogbl
        - link "Search for Images" [ref=e12] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=en&ogbl
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]
      - link "Sign in" [ref=e20] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e23]
  - search [ref=e26]:
    - generic [ref=e28]:
      - generic [ref=e30]:
        - button "Add files and tools" [ref=e35] [cursor=pointer]
        - combobox "Search" [active] [ref=e40]
        - generic [ref=e41]:
          - generic [ref=e42]:
            - button "Search by voice" [ref=e45] [cursor=pointer]
            - button "Search by image" [ref=e50] [cursor=pointer]
          - link "AI Mode" [ref=e53] [cursor=pointer]
      - generic [ref=e66]:
        - button "Google Search" [ref=e67] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e68] [cursor=pointer]
  - generic [ref=e69]:
    - generic [ref=e77]:
      - generic [ref=e78]: Watch now!
      - link "We just unveiled our latest lineup of AI-powered Pixel devices" [ref=e79] [cursor=pointer]
    - generic [ref=e81]:
      - text: "Google offered in:"
      - link "हिन्दी" [ref=e82] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=hi&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCCk
      - link "বাংলা" [ref=e83] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=bn&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCCo
      - link "తెలుగు" [ref=e84] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=te&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCCs
      - link "मराठी" [ref=e85] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=mr&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCCw
      - link "தமிழ்" [ref=e86] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=ta&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCC0
      - link "ગુજરાતી" [ref=e87] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=gu&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCC4
      - link "ಕನ್ನಡ" [ref=e88] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=kn&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCC8
      - link "മലയാളം" [ref=e89] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=ml&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCDA
      - link "ਪੰਜਾਬੀ" [ref=e90] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_GYtoHB3Rli5Iobl7Mqmw3S0i1OA%3D&hl=pa&source=homepage&sa=X&ved=0ahUKEwiv_PKC6ZyWAxVjXWwGHQq0AFUQ2ZgBCDE
  - contentinfo [ref=e92]:
    - generic [ref=e93]: India
    - generic [ref=e94]:
      - generic [ref=e95]:
        - link "Advertising" [ref=e96] [cursor=pointer]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e97] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e98] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e99]:
        - link "Privacy" [ref=e100] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e101] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e105] [cursor=pointer]
```

# Test source

```ts
  1  | const {test,expect} = require('@playwright/test')
  2  | 
  3  | test('Screenshot',async({page})=>
  4  | {
  5  |     await page.goto('https://www.google.com/');
  6  |     await page.screenshot({path: 'landing.png'});
  7  | })
  8  | 
  9  | test.only('Visual',async({page})=>
  10 | {
  11 |     await page.goto('https://www.google.com/');
> 12 |     expect(await page.screenshot()).toMatchSnapshot('landing.png');
     |                                     ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  13 | })
```