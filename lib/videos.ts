export type Video = { id: string; title: string };
export type VideoGroup = { title: string; videos: Video[] };

export const CHANNEL_URL = "https://youtube.com/@unixkarma";

// Security videos from my YouTube channel (in Spanish), grouped by topic.
export const videoGroups: VideoGroup[] = [
  {
    "title": "Networking",
    "videos": [
      {
        "id": "TlBln-of-Ds",
        "title": "TCP vs UDP: Diferencias clave entre los dos protocolos"
      },
      {
        "id": "IEDUD4I8tz0",
        "title": "Qué es Tor y Cómo Funciona"
      }
    ]
  },
  {
    "title": "Cryptography",
    "videos": [
      {
        "id": "ls0dlcv_-4o",
        "title": "Criptografía #4: Funciones Hash EXPLICADAS"
      },
      {
        "id": "ojtQn-hMJhE",
        "title": "COMPUTADORAS CUÁNTICAS: La Amenaza de la Criptografía Moderna"
      }
    ]
  },
  {
    "title": "Live: cryptography with Python and CryptoHack",
    "videos": [
      {
        "id": "JU9FPqHwEFA",
        "title": "Criptografía Con Python y CryptoHack"
      },
      {
        "id": "7kLySTa_xLk",
        "title": "Criptografía con Python y CryptoHack #2"
      },
      {
        "id": "nPs1HBv3n2I",
        "title": "Criptografía con Python y CryptoHack #3"
      },
      {
        "id": "7P0Le_srbn8",
        "title": "Criptografía #4 con Python y CryptoHack"
      },
      {
        "id": "CBzg5ESL_TY",
        "title": "Criptografía #5 con Python y CryptoHack"
      },
      {
        "id": "fY1SCloWHfM",
        "title": "Criptografía #6 con Python y CryptoHack"
      }
    ]
  },
  {
    "title": "Live: Hack The Box",
    "videos": [
      {
        "id": "Dit8YBaC0HY",
        "title": "Resolviendo una maquinita un jueves por la noche"
      },
      {
        "id": "r-I3aFZBhOc",
        "title": "HackTheBox un sabado por la tarde"
      }
    ]
  },
  {
    "title": "Vulnerabilities and techniques",
    "videos": [
      {
        "id": "3QA3lKx1VKg",
        "title": "PHP2SHELL: Vulnerabilidad más loca de octubre del 2026"
      },
      {
        "id": "OZYyCCmLYa0",
        "title": "MELTDOWN: VULNERABILIDAD OCULTA POR MÁS DE 20 AÑOS"
      },
      {
        "id": "EUxzDQyDAEU",
        "title": "Rootkits Persistentes: La Pesadilla del Firmware"
      },
      {
        "id": "omiNmLNSpRs",
        "title": "Egg Hunters: ¿Qué Son en el Contexto de la Seguridad Informática?"
      },
      {
        "id": "bDUeWL3aBAU",
        "title": "COOKIES: Qué Son y Cómo Pueden Ser Explotadas"
      }
    ]
  },
  {
    "title": "Linux and OverTheWire Bandit",
    "videos": [
      {
        "id": "_6e1xEDmZB0",
        "title": "Cómo Funciona Linux (Kernel)"
      },
      {
        "id": "dOMLFJ5juPE",
        "title": "¿Por qué deberías aprender a usar Linux?"
      },
      {
        "id": "vq8JRCdWWHM",
        "title": "Bandit 0-5: Comandos Básicos de Linux"
      },
      {
        "id": "VduaWuazlJk",
        "title": "Bandit 6 - 10: Comandos Básicos de Linux"
      },
      {
        "id": "X4URgiXd8dY",
        "title": "Bandit 11 - 15: Comandos de Linux"
      },
      {
        "id": "4LRGODg8vgw",
        "title": "Bandit 15 - 17: Comandos de Redes en Linux"
      },
      {
        "id": "DyQIqe6IfB4",
        "title": "Bandit 18 - 21 : Permisos, conexiones TCP/UDP y tareas en Linux."
      },
      {
        "id": "6sIsHDjKXtE",
        "title": "Bandit 22 - 23: Scripts en Bash en Linux"
      },
      {
        "id": "H4CDuQ9PAt4",
        "title": "Bandit 23 - 24: Shell Scripts y Bruteforcing en Linux"
      },
      {
        "id": "2vbmqH3JxH8",
        "title": "Bandit 25 - 27: Vim, Git y Shells en Linux"
      }
    ]
  },
  {
    "title": "OPSEC and getting started",
    "videos": [
      {
        "id": "b3UIATOmFVk",
        "title": "OPSEC: Vuélvete invisible dentro del internet"
      }
    ]
  },
  {
    "title": "Hacking stories",
    "videos": [
      {
        "id": "48CF01CNo1w",
        "title": "El hackeo que arruinó fin de año..."
      },
      {
        "id": "r56YFOELeaQ",
        "title": "Binance 2026: El Robo de Cripto Más Grande  de la Historia"
      },
      {
        "id": "LAvWz1UyWsM",
        "title": "ANOM: Cuando El FBI Montó Un Negocio De Celulares Encriptados"
      },
      {
        "id": "pRL3Er9EAh0",
        "title": "SIMCARTEL: 40,000 TARJETAS SIM CONFISCADAS"
      },
      {
        "id": "NHxNBUjRuXw",
        "title": "Hackeó la NASA en busca de OVNIS"
      },
      {
        "id": "RZYv-IWtYno",
        "title": "La caída del rey de la DEEP WEB"
      },
      {
        "id": "srr7OhuoTAA",
        "title": "JOHN MCAFEE: ¿Millonario, criminal y... genio?"
      }
    ]
  }
];

// Shown on the home page: the most-watched ones.
export const featuredVideoIds = ["b3UIATOmFVk", "_6e1xEDmZB0", "OZYyCCmLYa0"];
