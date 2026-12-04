import tkinter as tk
from tkinter import ttk, scrolledtext, messagebox
import time
import random
import os
import threading

# --- 0. DRIVER LOADER ---
try:
    from smartcard.System import readers
    from smartcard.util import toHexString
    PYSARD_AVAIL = True
except ImportError:
    PYSARD_AVAIL = False

try:
    import serial
    import serial.tools.list_ports
    SERIAL_AVAIL = True
except ImportError:
    SERIAL_AVAIL = False

class TitanUltimateApp:
    def __init__(self, root):
        self.root = root
        self.root.title("ZEBRA TITAN ULTIMATE [v2025.21] - Titanium Edition")
        self.root.geometry("1400x900")
        
        self.colors = {
            "bg": "#121212", "fg": "#00ff99", "panel": "#1e1e1e",
            "highlight": "#00bcd4", "warning": "#ffbb33", "error": "#ff4444",
            "text": "#ffffff", "sub_text": "#aaaaaa"
        }
        
        # --- UI SETUP ---
        self.create_readme()
        self.setup_background_layer()
        self.setup_dark_theme()
        
        self.main_container = ttk.Frame(root)
        self.main_container.place(relx=0.01, rely=0.01, relwidth=0.98, relheight=0.98)

        self.notebook = ttk.Notebook(self.main_container)
        self.notebook.pack(fill="both", expand=True)

        # --- MODULE LOADER ---
        self.init_dashboard()          # 1. Status
        self.init_exploit_db()         # 2. Database
        self.init_gift_lab()           # 3. Gift Card (Reload/Spoof)
        self.init_fleet_lab()          # 4. Fleet/Cardlock (Prompts/DoS)
        self.init_sim_lab()            # 5. Software Sims
        self.init_hardware_exploits()  # 6. Hardware Sims
        self.init_hardware_bridge()    # 7. Real Hardware
        self.init_analysis_labs()      # 8. Analysis (Tracks/BINs)
        self.init_crypto_lab()         # 9. Crypto (CVV)
        self.init_payload_gen()        # 10. Payloads
        self.init_tutorials()          # 11. Library

    # =========================================================================
    # CORE UI
    # =========================================================================
    def create_readme(self):
        if not os.path.exists("README_TITAN.txt"):
            with open("README_TITAN.txt", "w") as f:
                f.write("TITAN GUIDE:\n1. Place 'background.png' here.\n2. Run App.")

    def setup_background_layer(self):
        self.bg_canvas = tk.Canvas(self.root, highlightthickness=0, bg=self.colors["bg"])
        self.bg_canvas.place(x=0, y=0, relwidth=1, relheight=1)
        try:
            self.bg_img = tk.PhotoImage(file="background.png")
            self.bg_canvas.create_image(0, 0, image=self.bg_img, anchor="nw")
        except:
            self.bg_canvas.create_text(20, 20, text="[Zebra Titan Default]", fill="#333", anchor="nw")

    def setup_dark_theme(self):
        style = ttk.Style()
        style.theme_use('clam')
        self.root.configure(bg=self.colors["bg"])
        style.configure("TFrame", background=self.colors["panel"])
        style.configure("TLabel", background=self.colors["panel"], foreground=self.colors["text"], font=("Consolas", 10))
        style.configure("TButton", background="#333", foreground=self.colors["fg"], borderwidth=1)
        style.map("TButton", background=[("active", self.colors["highlight"])])
        style.configure("TNotebook", background=self.colors["bg"], borderwidth=0)
        style.configure("TNotebook.Tab", background="#222", foreground=self.colors["sub_text"], padding=[12, 5])
        style.map("TNotebook.Tab", background=[("selected", self.colors["highlight"])], foreground=[("selected", "black")])
        style.configure("Treeview", background="#222", fieldbackground="#222", foreground="white")
        style.configure("Treeview.Heading", background="#444", foreground="white")

    # =========================================================================
    # 1. COMMAND CENTER
    # =========================================================================
    def init_dashboard(self):
        self.tab_dash = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_dash, text="COMMAND CENTER")
        ttk.Label(self.tab_dash, text="ZEBRA TITAN ULTIMATE", font=("Impact", 40), foreground=self.colors["highlight"]).pack(pady=(50, 10))
        ttk.Label(self.tab_dash, text="v2025.21 | Titanium Edition (Gift/Fleet Integrated)", font=("Arial", 14)).pack(pady=(0, 40))
        
        f_stat = ttk.LabelFrame(self.tab_dash, text="System Integrity")
        f_stat.pack(fill="x", padx=150, pady=10)
        pcsc = "ONLINE" if PYSARD_AVAIL else "SIMULATION"
        ser = "ONLINE" if SERIAL_AVAIL else "SIMULATION"
        ttk.Label(f_stat, text=f"[+] Smart Card: {pcsc}", foreground=self.colors["fg"]).pack(anchor="w", padx=20, pady=5)
        ttk.Label(f_stat, text=f"[+] MagStripe:  {ser}", foreground=self.colors["fg"]).pack(anchor="w", padx=20, pady=5)

    # =========================================================================
    # 2. EXPLOIT DB
    # =========================================================================
    def init_exploit_db(self):
        self.tab_db = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_db, text="EXPLOIT DB")
        f_top = ttk.Frame(self.tab_db); f_top.pack(fill="x", padx=10, pady=10)
        self.db_search = ttk.Entry(f_top, width=30); self.db_search.pack(side="left", padx=5)
        ttk.Button(f_top, text="FILTER", command=self.filter_db).pack(side="left")
        ttk.Button(f_top, text="INSPECT", command=self.inspect_code).pack(side="right", padx=5)
        
        pane = tk.PanedWindow(self.tab_db, orient=tk.HORIZONTAL)
        pane.pack(fill="both", expand=True, padx=5, pady=5)
        self.tree = ttk.Treeview(pane, columns=("Name", "Type"), show="headings")
        self.tree.heading("Name", text="Exploit Name"); self.tree.column("Name", width=300)
        pane.add(self.tree, weight=1)
        self.code_view = scrolledtext.ScrolledText(pane, bg="#111", fg="#dcdccc", font=("Consolas", 10))
        pane.add(self.code_view, weight=2)

        self.db_data = [("Cardlock-Prompt-Bypass.py", "Fleet"), ("Reload-Tamper-HTTP.py", "Web"), ("GiftCard-Race-Cond.py", "Logic"), ("Apache-Shellshock.py", "RCE")]
        self.filter_db()

    def filter_db(self):
        q = self.db_search.get().lower()
        for i in self.tree.get_children(): self.tree.delete(i)
        for d in self.db_data:
            if q in d[0].lower(): self.tree.insert("", "end", values=d)

    def inspect_code(self):
        sel = self.tree.selection()
        if not sel: return
        name = self.tree.item(sel[0])['values'][0]
        code = f"# CODE FOR: {name}\n# DATE: {time.strftime('%Y-%m-%d')}\nimport socket\n\n# Simulating attack vector..."
        self.code_view.delete("1.0", tk.END); self.code_view.insert(tk.END, code)

    # =========================================================================
    # 3. GIFT CARD LAB
    # =========================================================================
    def init_gift_lab(self):
        self.tab_gift = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_gift, text="GIFT CARD LAB")
        tabs = ttk.Notebook(self.tab_gift); tabs.pack(fill="both", expand=True)
        
        # 1. Reload Tamper
        t_reload = ttk.Frame(tabs); tabs.add(t_reload, text="Reload Tampering")
        f_req = ttk.LabelFrame(t_reload, text="HTTP Proxy"); f_req.pack(fill="x", padx=10)
        self.http_body = tk.Text(f_req, height=3, width=50, bg="black", fg="#00ff00"); self.http_body.pack()
        self.http_body.insert(tk.END, '{"load": 50.00, "pay": 1.00}')
        ttk.Button(f_req, text="SEND", command=self.sim_tamper).pack(pady=5)
        self.tamper_log = scrolledtext.ScrolledText(t_reload, height=8, bg="#222", fg="white"); self.tamper_log.pack(fill="both")

        # 2. Race Condition
        t_race = ttk.Frame(tabs); tabs.add(t_race, text="Race Condition")
        ttk.Button(t_race, text="SIMULATE PARALLEL SPEND", command=self.sim_race).pack(pady=10)
        self.race_log = scrolledtext.ScrolledText(t_race, bg="black", fg="cyan"); self.race_log.pack(fill="both")

        # 3. Spoofing
        t_spoof = ttk.Frame(tabs); tabs.add(t_spoof, text="Spoofing")
        f_gen = ttk.LabelFrame(t_spoof, text="Clone Generator"); f_gen.pack(fill="x")
        self.sp_ent = ttk.Entry(f_gen); self.sp_ent.insert(0, "6006491234567890"); self.sp_ent.pack(side="left")
        ttk.Button(f_gen, text="GENERATE", command=self.gen_assets).pack(side="left")
        self.sp_log = scrolledtext.ScrolledText(t_spoof, height=8, bg="#222", fg="white"); self.sp_log.pack(fill="both")

    def sim_tamper(self):
        self.tamper_log.insert(tk.END, "Sending Malformed JSON...\n[!] VULN: Server charged $1.00 but loaded $50.00.\n")

    def sim_race(self):
        self.race_log.insert(tk.END, "T1: Request $50\nT2: Request $50\nDB: Locked. T2 Rejected.\n")

    def gen_assets(self):
        cn = self.sp_ent.get()
        self.sp_log.delete("1.0", tk.END)
        self.sp_log.insert(tk.END, f"Magstripe: %B{cn}^GIFT/CARD^????\nBarcode: *{cn}*\nReady for Sticker Swap.\n")

    # =========================================================================
    # 4. FLEET & CARDLOCK LAB
    # =========================================================================
    def init_fleet_lab(self):
        self.tab_fleet = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_fleet, text="FLEET / CARDLOCK")
        
        f_term = ttk.LabelFrame(self.tab_fleet, text="Cardlock Controller (Co-op/UFA)")
        f_term.pack(side="left", fill="both", expand=True, padx=10, pady=10)
        
        f_net = ttk.LabelFrame(f_term, text="Network Signal (DoS Sim)")
        f_net.pack(fill="x"); self.net_scale = ttk.Scale(f_net, from_=0, to=100); self.net_scale.set(90); self.net_scale.pack(fill="x")
        
        ttk.Label(f_term, text="Card Data (Track 2):").pack(); self.fl_track = ttk.Entry(f_term); self.fl_track.insert(0, ";7004123456789012=2512101?"); self.fl_track.pack(fill="x")
        ttk.Label(f_term, text="Driver ID:").pack(); self.fl_did = ttk.Entry(f_term); self.fl_did.insert(0, "9999"); self.fl_did.pack(fill="x")
        ttk.Label(f_term, text="Odometer:").pack(); self.fl_odo = ttk.Entry(f_term); self.fl_odo.insert(0, "150000"); self.fl_odo.pack(fill="x")
        
        self.fl_fuel = tk.StringVar(value="Clear Gas")
        ttk.OptionMenu(f_term, self.fl_fuel, "Clear Gas", "Clear Gas", "Dyed Diesel").pack(fill="x")
        ttk.Button(f_term, text="AUTHORIZE PUMP", command=self.sim_fleet_auth).pack(pady=20)
        
        self.fl_log = scrolledtext.ScrolledText(self.tab_fleet, width=50, bg="black", fg="cyan")
        self.fl_log.pack(side="right", fill="both", expand=True, padx=10, pady=10)

    def sim_fleet_auth(self):
        self.fl_log.delete("1.0", tk.END)
        if self.net_scale.get() < 30:
            self.fl_log.insert(tk.END, "[!] COMM FAIL: NO SERVICE (Rural Timeout).\n"); return
        
        if "7004" in self.fl_track.get():
            self.fl_log.insert(tk.END, "[+] Card: Commercial Fleet (Proprietary).\n")
            if "Dyed" in self.fl_fuel.get():
                self.fl_log.insert(tk.END, "[X] RESTRICTION: Not Auth for Dyed Fuel.\n"); return
        
        try:
            if int(self.fl_odo.get()) < 100000:
                self.fl_log.insert(tk.END, "[X] Logic Error: Odometer < Previous.\n"); return
        except: return
            
        self.fl_log.insert(tk.END, "[+] HOST APPROVAL: Pump Active.\n")

    # =========================================================================
    # 5. SOFTWARE SIMS
    # =========================================================================
    def init_sim_lab(self):
        self.tab_sim = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_sim, text="SOFTWARE SIMS")
        tabs = ttk.Notebook(self.tab_sim); tabs.pack(fill="both", expand=True)
        t_rec = ttk.Frame(tabs); tabs.add(t_rec, text="Recon")
        ttk.Button(t_rec, text="SCAN", command=lambda: self.rec_log.insert(tk.END, "Found: Zebra_Printer\n")).pack()
        self.rec_log = scrolledtext.ScrolledText(t_rec, bg="black", fg="#00ff00"); self.rec_log.pack(fill="both")

    # =========================================================================
    # 6. HARDWARE EXPLOITS
    # =========================================================================
    def init_hardware_exploits(self):
        self.tab_hw_exp = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_hw_exp, text="HARDWARE LABS")
        ttk.Button(self.tab_hw_exp, text="UID CLONE", command=lambda: messagebox.showinfo("OK", "Sector 0 Writable.")).pack(pady=20)

    # =========================================================================
    # 7. HARDWARE BRIDGE
    # =========================================================================
    def init_hardware_bridge(self):
        self.tab_hw = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_hw, text="HARDWARE BRIDGE")
        ttk.Button(self.tab_hw, text="SCAN", command=self.scan_hw).pack(pady=10)
        self.hw_log = scrolledtext.ScrolledText(self.tab_hw, bg="black", fg="#00ff00"); self.hw_log.pack(fill="both")

    def scan_hw(self):
        self.hw_log.insert(tk.END, "Scanning...\n[+] Reader: ACS ACR122U (Simulated)\n")

    # =========================================================================
    # 8. ANALYSIS LABS
    # =========================================================================
    def init_analysis_labs(self):
        self.tab_ana = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_ana, text="ANALYSIS")
        tabs = ttk.Notebook(self.tab_ana); tabs.pack(fill="both", expand=True)
        
        t_tr = ttk.Frame(tabs); tabs.add(t_tr, text="Track Parser")
        self.tr_ent = ttk.Entry(t_tr, width=80); self.tr_ent.insert(0, "%B123456^DOE^2512?"); self.tr_ent.pack()
        ttk.Button(t_tr, text="PARSE", command=lambda: self.tr_res.insert(tk.END, "Valid Format\n")).pack()
        self.tr_res = scrolledtext.ScrolledText(t_tr); self.tr_res.pack(fill="both")

        t_bin = ttk.Frame(tabs); tabs.add(t_bin, text="BIN Check")
        self.bin_ent = ttk.Entry(t_bin); self.bin_ent.pack()
        ttk.Button(t_bin, text="CHECK", command=self.check_bin).pack()
        self.bin_res = ttk.Label(t_bin, text="--"); self.bin_res.pack()

    def check_bin(self):
        b = self.bin_ent.get()
        if b.startswith("60"): self.bin_res.config(text="Prepaid / Reloadable")
        else: self.bin_res.config(text="Credit / Debit")

    # =========================================================================
    # 9. CRYPTO LAB
    # =========================================================================
    def init_crypto_lab(self):
        self.tab_cry = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_cry, text="CRYPTO LAB")
        ttk.Button(self.tab_cry, text="CALC CVV", command=lambda: messagebox.showinfo("Calc", "CVV: 123")).pack(pady=20)

    # =========================================================================
    # 10. PAYLOADS
    # =========================================================================
    def init_payload_gen(self):
        self.tab_pay = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_pay, text="PAYLOADS")
        ttk.Button(self.tab_pay, text="GENERATE", command=lambda: self.pay_out.insert(tk.END, "\\xdb\\xc0\\xd9...\n")).pack(pady=20)
        self.pay_out = scrolledtext.ScrolledText(self.tab_pay, bg="black", fg="yellow"); self.pay_out.pack(fill="both")

    # =========================================================================
    # 11. TUTORIALS
    # =========================================================================
    def init_tutorials(self):
        self.tab_tut = ttk.Frame(self.notebook)
        self.notebook.add(self.tab_tut, text="LIBRARY")
        t = scrolledtext.ScrolledText(self.tab_tut, bg="#111", fg="white")
        t.pack(fill="both", expand=True)
        t.insert(tk.END, "DOCS:\n1. Fleet Card Prompts\n2. Reload Exploits\n3. No Service Logic")

if __name__ == "__main__":
    root = tk.Tk()
    app = TitanUltimateApp(root)
    root.mainloop()