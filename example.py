# Install the Python SDK from https://www.nirmaanly.com/developers
# Set NIRMAANLY_API_KEY in your server environment.
import os
import time
from nirmaanly import Nirmaanly

api = Nirmaanly()
data = dict(prompt="Build a bakery menu for Bhopal", language="en")
print(api.estimate(**data))
# Paid opt-in. Supply a unique operation ID, reusing it only for retries.
if key := os.getenv("NIRMAANLY_BUILD_ID"):
    job_id = api.generate(key, **data)["job_id"]
    print(job_id)
    for _ in range(65):
        time.sleep(5)
        job = api.job(job_id)
        if job["status"] == "failed":
            raise RuntimeError("Generation failed")
        if job["status"] == "succeeded":
            source = api.export(job["project_id"])
            with open(job_id + ".zip", "xb") as file:
                file.write(source)
            break
    else:
        raise TimeoutError("Check the saved job ID before retrying")
