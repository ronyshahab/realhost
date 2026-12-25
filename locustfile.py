
import random
import json
from locust import HttpUser, task, between

HOSTING_TYPES = {
    "webhosting": "shared",
    "wordpress": "shared",
    "resellerhosting": "reseller",
    "cloudhosting": "cloud",
    "linuxvpsserver": "vps",
    "windowsvpsserver": "vps",
    "managedvpsserver": "managed_vps",
    "managedwindowsvpsserver": "managed_vps",
    "dedicatedlinuxserver": "dedicated",
    "dedicatedwindowsserver": "dedicated",
    "managedDedicatedLinuxServer": "managed_dedicated",
    "managedDedicatedWindowsServer": "managed_dedicated",
}

RAM = {
    "shared": [1, 2, 3, 4, 6, 8, 12, 16],
    "reseller": [2, 4, 6, 8, 12, 16, 32],
    "cloud": [2, 4, 8, 12, 16, 32, 64],
    "vps": [1, 2, 4, 6, 8, 12, 16, 32, 64],
    "managed_vps": [2, 4, 8, 12, 16, 32, 64],
    "dedicated": [8, 16, 32, 64, 128, 256],
    "managed_dedicated": [8, 16, 32, 64, 128, 256],
}

STORAGE = {
    "shared": [10, 15, 20, 30, 40, 50, 100, 200, 500],
    "reseller": [20, 40, 50, 100, 200, 500, 1000],
    "cloud": [30, 50, 80, 100, 200, 500, 1000, 2000],
    "vps": [20, 40, 50, 80, 100, 200, 500, 1000, 2000],
    "managed_vps": [30, 50, 100, 200, 500, 1000, 2000],
    "dedicated": [500, 1000, 2000, 3000, 4000, 5000, 10000],
    "managed_dedicated": [500, 1000, 2000, 3000, 5000, 10000],
}

CPU = {
    "shared": [1, 2, 3, 4, 6, 8],
    "reseller": [1, 2, 4, 6, 8],
    "cloud": [1, 2, 4, 6, 8, 12, 16],
    "vps": [1, 2, 3, 4, 6, 8, 12, 16],
    "managed_vps": [1, 2, 4, 6, 8, 12, 16],
    "dedicated": [4, 6, 8, 12, 16, 24, 32, 48, 64],
    "managed_dedicated": [4, 6, 8, 12, 16, 24, 32, 48, 64],
}





def random_bool(probability=0.5):
    return random.random() < probability


def random_price(currency, category):

    ranges = {
        "usd": {
            "shared": (2, 40),
            "reseller": (10, 100),
            "cloud": (10, 150),
            "vps": (5, 200),
            "managed_vps": (15, 300),
            "dedicated": (50, 500),
            "managed_dedicated": (100, 800),
        },
        "inr": {
            "shared": (100, 1500),
            "reseller": (500, 4000),
            "cloud": (500, 6000),
            "vps": (300, 8000),
            "managed_vps": (800, 12000),
            "dedicated": (3000, 25000),
            "managed_dedicated": (5000, 40000),
        },
        "eur": {
            "shared": (2, 40),
            "reseller": (10, 100),
            "cloud": (10, 150),
            "vps": (5, 200),
            "managed_vps": (15, 300),
            "dedicated": (50, 500),
            "managed_dedicated": (100, 800),
        },
        "gbp": {
            "shared": (2, 35),
            "reseller": (8, 90),
            "cloud": (8, 130),
            "vps": (5, 180),
            "managed_vps": (12, 250),
            "dedicated": (40, 450),
            "managed_dedicated": (80, 700),
        },
    }

    low, high = ranges[currency][category]
    return round(random.uniform(low, high), 2)


def generate_payload():
    hosting_type = random.choice(list(HOSTING_TYPES.keys()))
    category = HOSTING_TYPES[hosting_type]

    currency = random.choice(["usd", "inr", "eur", "gbp"])
    tenure = random.choice([1, 12, 24, 36, 48])

    payload = {
        "type": hosting_type,
        "currency": currency,
        "priority": random.choice(["cost", "fast"]),
        "tenure": tenure,
        "price": random_price(currency, category),


        "ram": random.choice(RAM[category]),
        "storage": random.choice(STORAGE[category]),
        "cpu_core": random.choice(CPU[category]),
    }


    if category in ["shared", "reseller"]:
        payload.update({
            "website": random.choice(
                [1, 2, 5, 10, 20, 50, 100, 200]
            ),
            "monthly_visit": random.choice(
                [1000, 5000, 10000, 25000, 50000,
                 100000, 250000, 500000]
            ),
            "bandwidth": random.choice(
                [10, 25, 50, 100, 250, 500, 1000, 2000]
            ),
        })


    elif category in [
        "cloud", "vps", "managed_vps",
        "dedicated", "managed_dedicated"
    ]:
        payload.update({
            "bandwidth": random.choice(
                [500, 1000, 2000, 3000, 5000, 10000]
            ),
        })


    if category == "reseller":
        payload["website"] = random.choice(
            [10, 20, 30, 50, 100, 200]
        )

    payload.update({
        "backup": random.choice([0, 1, 7, 14, 30]),
        "moneyback": random.choice([0, 7, 15, 30, 45, 60]),
        "free_ssl": random_bool(0.65),
        "security": random_bool(0.40),
    })


    if category in ["shared", "reseller"]:
        payload["cpanel"] = random_bool(0.35)
        payload["include_domain"] = random_bool(0.30)
        payload["cdn"] = random_bool(0.25)


    if category in [
        "cloud", "vps", "managed_vps",
        "dedicated", "managed_dedicated"
    ]:
        payload["dedicated_ip"] = random_bool(0.40)

    return payload



class RealHostUser(HttpUser):
    wait_time = between(1, 3)

    @task
    def test_recommendation(self):
        


#         payload = {
#     "type": "webhosting",
#     "currency": "gbp",
#     "priority": "cost",
#     "tenure": 48,
#     "price": 24.96,
#     "ram": 8,
#     "storage": 50,
#     "cpu_core": 6,
#     "website": 1,
#     "monthly_visit": 500000,
#     "bandwidth": 100,
#     "backup": 7,
#     "moneyback": 30,
#     "free_ssl": True,
#     "security": False,
#     "cpanel": False,
#     "include_domain": False,
#     "cdn": False
# }

        
        payload = generate_payload()

        with self.client.post(
            "/api/get_recommendation3",
            json=payload,
            catch_response=True
        ) as response:

            with open("testing.txt", "w", encoding="utf-8") as file:
                file.write("\n" + "=" * 70 + "\n")
                file.write("INPUT:\n")
                file.write(json.dumps(payload, indent=4, ensure_ascii=False))

                file.write(f"\n\nSTATUS: {response.status_code}\n")

                print("ERROR:", response.error if hasattr(response, "error") else None)

                try:
                    output = response.json()
                    file.write("OUTPUT Got:\n")
                    file.write(json.dumps(output, indent=4, ensure_ascii=False))
                except ValueError:
                    file.write("OUTPUT:\n")
                    file.write(response.text)

                file.write("\n" + "=" * 70 + "\n")
            if response.status_code == 200:
                response.success()
            else:
                response.failure(
                    f"HTTP {response.status_code}: {response.text}"
                )
        
        with self.client.post(
            "/api/get_overpaying_score",
            json=payload,
            catch_response=True
        ) as response:

            with open("overpaying.txt", "w", encoding="utf-8") as file:
                file.write("\n" + "=" * 70 + "\n")
                file.write("INPUT:\n")
                file.write(json.dumps(payload, indent=4, ensure_ascii=False))

                file.write(f"\n\nSTATUS: {response.status_code}\n")

                print("ERROR:", response.error if hasattr(response, "error") else None)

                try:
                    output = response.json()
                    file.write("OUTPUT Got:\n")
                    file.write(json.dumps(output, indent=4, ensure_ascii=False))
                except ValueError:
                    file.write("OUTPUT:\n")
                    file.write(response.text)

                file.write("\n" + "=" * 70 + "\n")
            if response.status_code == 200:
                response.success()
            else:
                response.failure(
                    f"HTTP {response.status_code}: {response.text}"
                )
