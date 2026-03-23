import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_ANON_KEY")

if not url or not key:
    print("Supabase URL or Key is missing")
    exit(1)

supabase: Client = create_client(url, key)

PETS = [
  {
    "id": "1",
    "name": "小金 (Goldie)",
    "breed": "黃金獵犬",
    "age": "2 歲",
    "gender": "公",
    "status": "待領養",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAu2GzoDfoWXxpqGkM2xM_s5wPNzpSubrNDx3JaY9jddhL7MoHyzwa7l0rSHpaR99mYK-LONbpPtgLLgqQ4a_S1cyObiO62B1TazKbFr1DPStx7gvSRfbWZ9XLF9sj7y9a9c54aOwk7jc8xL2zEC1pmYHiPtl0QgmNccZVOiMnc9EfLymyIzhUt0E5-MdlM9gdNacoBLsD5zjwy8Cm6YKv3JINaef-f3qVQlPtpyG3VE7rqX-eXjdq05Sde73Id3rYLOVxomDu_vhw",
    "description": "小金是個溫暖的陽光大男孩，最喜歡在草地上奔跑，他正期待著一個能陪他玩球的永遠的家。",
    "traits": ["親人好動", "已結紮", "已打疫苗"],
    "weight": "28 kg",
    "location": "台北市, 台灣",
    "healthReport": {
      "vaccination": "已完成",
      "sterilization": "已完成",
      "deworming": "定期進行",
      "microchip": "已植入"
    },
    "story": "布丁是在三個月前被我們的救援團隊發現的。當時他獨自在河堤邊徘徊，眼神中充滿了疑惑但沒有恐懼。經過這段時間的照顧與社會化訓練，他展現了典型黃金獵犬的優秀特質：極度的忠誠與對人類的無條件信任。",
    "adoptionConditions": [
      "認同不放養、不關籠、不鍊養",
      "家庭成員全數同意領養計畫",
      "需有穩定經濟能力支持醫療開銷",
      "願意配合後續追蹤與居家環境評估",
      "每年定期施打疫苗及預防針"
    ]
  },
  {
    "id": "2",
    "name": "露露 (Lulu)",
    "breed": "英國短毛貓",
    "age": "4 歲",
    "gender": "母",
    "status": "觀察中",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAlZGEarzLOv-6KFS7mI4FVID4n9lbsuVtOuTb9pecKZxFQhTfVOyLRsd1YgsuGBBb0NfGxADyJdhRLPLj0_BlwqP4h2_4hxy9WEQ7-eeKnNPUHaoltnW3vYTryCE_sZLObqX_utmp2q623tcFeVdSsNIKoenkjpwH5IeXbd4Wu80fDcmzM4TVWDXl_4OkF_SMt6wUZ-2rKC4ZjOzmpGLtdi0OMYFPKJIJB0W0R1nndmocRy_WaVzohTbpR4jjBwr80sBDlWvzWMTo",
    "description": "露露是個優雅的小公主，雖然初見面比較害羞，但只要建立信任，她會是你最貼心的陪伴者。",
    "traits": ["文靜優雅", "適合成人大樓"],
    "location": "新北市, 台灣"
  },
  {
    "id": "4",
    "name": "黑豆 (Beans)",
    "breed": "米克斯",
    "age": "3 歲",
    "gender": "公",
    "status": "待領養",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB_4eH5qun9Vbonsdbh0gchQUzXrjQTLqVP6b2cC1JxKe6DpeMl0wJGyVJ6jsWQopglayvWlzt46d7T_ddEDCP6kLgBzRSoas_nAa0XYHa_v6aoCuPgIwRgpp_vB3uaBnieCYTkwMNpUUCNPbA-rXoXF2pAdoMBB26JwdFJ46sCEnECqltVdyHHe-B77QAk-sHsU3dWqjhHM0-EboVnVBTF6DHNsdBZ-03k2Eav0OPNH-o6f1493Oq0pwUzGUygW_EvFnioZSvibmQ",
    "description": "黑豆是個運動健將，已經學會坐下與握手。他非常聰明，領悟力極高，是一個完美的探險夥伴。",
    "traits": ["聰明乖巧", "聽從指令"],
    "location": "高雄市, 台灣"
  },
  {
    "id": "5",
    "name": "奶昔 (Shake)",
    "breed": "三花貓",
    "age": "5 個月",
    "gender": "母",
    "status": "待領養",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC0XDfAZKshB4VGQZ2kGOi6wKy0LzklH36jZg3hS7L3xtIDE-1qIS_OlCTzrLFJ-4x9bFtGxEc_3em9WBfABH3FnCw451DIr96h_0jAA93xxASnEcS861fYvvxACq7JJqfb-Z0R8zUFfOs8pXiA62Z2WFsToH4fo4ZYk10aQDuBhpLDGOMBMLgfRzaUFnOld9IcraYHW17CnQH-Ob-8sWKhqlfIvBXq3ouJ6Hie1vMTGahH5jTz1_u9zWJqx5g-3TLupAkIHNJKLE8",
    "description": "奶昔是隻充滿活力的小貓，喜歡到處探索。她非常親近其他貓咪，也很愛找人撒嬌。",
    "traits": ["幼年活力", "親貓親人"],
    "location": "桃園市, 台灣"
  }
]

APPLICATIONS = [
  {
    "id": "app1",
    "petName": "麻糬",
    "petImage": "https://lh3.googleusercontent.com/aida-public/AB6AXuDwCVSRhiZXxvej-aqpX2ZTvalK6bM4w5p5TdEX76TrkY6LBypKqjbX7eoqK2P20U1IgE_qW4rm_1WW8kvyQTejSsIEruM-UHmChHiz_8fQLsQvGXxdin3p1BhQtjVclFSVu3zoceH-d3XU4EmElxKxpGQ4KeIZZNQR9MjQw00_s6R6pF35qWei9SU5H5uuiTJ2RLwpLvfZQChH5VQDTorEpyb2Zf4Rnt6TGqiWHSTPsXygoqF5QVFM7Nv9jvcW3MHtPaizHunLzb4",
    "status": "審核中",
    "progress": 66
  },
  {
    "id": "app2",
    "petName": "露娜",
    "petImage": "https://lh3.googleusercontent.com/aida-public/AB6AXuAhcyMfbHwG3yLBR0R-CM06H_JLEqggU_IQ8_IDwM2iP3NUASFmEGdsH5oETC5svLDnmyZRffN5Mjt55YGlm9N3Nyd8AIkhCXUEn0XyH_lwUP7gnvubYvVjOy0gXagi_gymD5U543cUUKopLAbCcYY9ox0t2o9jEBmNP5Xp2Me-3o7Y3vgS77E8cLaapkX1FMNo4nTMWVgRyFnx2QhdNFKG2Liv48InaOVYQQOC2xdHsrKjKFVBR4bB_fvIQRzqzCEug7T4H0G177I",
    "status": "面試已安排",
    "progress": 100
  }
]

SUCCESS_STORIES = [
  {
    "id": "s1",
    "title": "布丁的森林冒險",
    "excerpt": "「從收容所來到我們家，布丁現在每天最期待的就是去後山散步...」",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ9ZyUBWTwyfVX4LYjVQ613b4dk66Ti9afUCJC39tGcMtJ02ogyCPAFdioyZ7-y4ZSDFHJ0ELftag9yGHuXvUNg2NLqdULBdQ0CPf7ruG5zzcllnnpgst_dHIvUSVXl1ldHL28F-RcTpfFhycbx5mmOthIMI7nd2Fp0VyfLxynROZDGjVWqljWj4BAHGHlrKkAN4O8JblN1kcGgWBsOQJZ9UsCuRC6cZBJt-p1CEjYBMT32ZNLyYuhbd6CT0bA_Vhyq7JfeHEKIMc",
    "category": "成功案例"
  },
  {
    "id": "s2",
    "title": "優雅的小黑",
    "excerpt": "「牠不再是那個躲在角落發抖的小貓...」",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB0FTS3xqQuKN_4XkoT8ZbV11uwX7RmOGUiQXcg3XNBjwZGEg0VE4eGDyZFmc15klcOUX55bGgi5_VLcv5U5O96hp-kuY3iTDSGxrYV2rvWEf_XR90vYFknam1khYWfmUKIw_voEV8GQm1iBMSPgVLamu5o6umYmZ5F_T1sXofcp1ondbAfmu-bBzdDxH8jzYE94KXzwOkfCjoDh1ZodOh-ivYp4C8XeH5DBjTltng6dOi5Da9ZpDYCYNQTV4f0Am-EQfwnFEbdO9Y",
    "category": "成功案例"
  },
  {
    "id": "s3",
    "title": "豆豆的午後時光",
    "excerpt": "「感謝 The Organic Guardian，讓我們遇見彼此。」",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDQqmx0Yjt4weM0HzH4O9RGZUX01Bm1TC3HIiO1SbkepXdvlt4jlQhNvwpMbAuPbKOciFX9kgDTTv8AkYoaeemooirxVZFaoXBwthhI-YKUfA96ElBopNwZNXB9RVUS-pT4SWMX7s1A_E5ppc-4vgMpiCf-Nn6idXMb4EQnMvMbu7L6zCCJjg5jbKAlpuLzSJzzB9t_-LQlDbcR8b0aM846KxnPG5yJaIvTugPsCeI04VhYHk4Tk6VkJxtPJCqlrX8HY3ZEC3ihUlU",
    "category": "成功案例"
  }
]

def main():
    print("Seeding database...")
    try:
        # Insert Pets
        res = supabase.table("pets").upsert(PETS).execute()
        print(f"Inserted {len(res.data) if hasattr(res, 'data') else 'some'} pets.")
        
        # Insert Applications
        res = supabase.table("applications").upsert(APPLICATIONS).execute()
        print(f"Inserted {len(res.data) if hasattr(res, 'data') else 'some'} applications.")
        
        # Insert Success Stories
        res = supabase.table("success_stories").upsert(SUCCESS_STORIES).execute()
        print(f"Inserted {len(res.data) if hasattr(res, 'data') else 'some'} success stories.")
        
        print("Database seeding completed successfully!")
    except Exception as e:
        print(f"Error seeding database: {e}")

if __name__ == "__main__":
    main()
