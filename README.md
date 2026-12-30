<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/banner-dark.svg">
  <img src="docs/img/banner-light.svg" alt="Nirmaanly API Examples. Turn a prompt into a React project from Node.js or Python." width="100%">
</picture>

# Nirmaanly API examples

Turn a prompt into a React project from Node.js or Python. Both samples start with a free credit estimate.

[Developer portal](https://www.nirmaanly.com/developers) · [Reference](https://www.nirmaanly.com/docs/api) · [Playground](https://www.nirmaanly.com/settings/developer/playground)

## Get started

Verify your email and enable API access in [Developer settings](https://www.nirmaanly.com/settings/developer). Create a key and store it as `NIRMAANLY_API_KEY` in your server environment. Never commit it or expose it in a browser. Leave `NIRMAANLY_BUILD_ID` unset for free estimates.

### Node.js 22+

```sh
npm install https://www.nirmaanly.com/developer/nirmaanly-sdk-1.0.0-beta.1.tgz
node example.mjs
```

### Python 3.10+

```sh
python -m pip install https://www.nirmaanly.com/developer/nirmaanly-1.0.0b1.zip
python example.py
```

## Generate a site

To spend credits, set `NIRMAANLY_BUILD_ID` to a unique UUID and run one example again. The sample submits a build, polls every five seconds and saves a ZIP. Reuse the same ID and input on a retry. Use a new ID for a different operation. Inspect generated source before running it.

## Postman

Import [postman.json](postman.json) and set the key in a private environment. Start with Engines and Estimates. For a paid build set requestId to a UUID, run Generate, then Jobs until succeeded. Use Export to download the ZIP. For a paid edit use a fresh editId. Never share an environment containing credentials.

The [OpenAPI definition](nirmaanly-openapi.json) lists all ten REST endpoints. For webhook signature verification see the [reference](https://www.nirmaanly.com/docs/api).

---

If these examples help you, please give this repo a star. It helps other people find it.
