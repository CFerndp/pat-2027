# HTTP
## Prerrequisitos

Para los ejercicios es necesario un terminal con los comandos `telnet`, `openssl`, `nc` y `curl` disponibles. Para ello, se puede usar un terminal de Github-Codespaces o el de tu propio ordenador.

### Codespaces
1. Desde tu cuenta en Github [crea](https://github.com/codespaces/new?skip_quickstart=true&machine=basicLinux32gb&repo=525552024&ref=main&geo=EuropeWest) un Codespace y arráncalo[^1]
1. En el terminal del Codespace ejecuta:
   ```bash
   sudo apt update ; sudo apt install -y telnet netcat-openbsd
   ```

### En tu ordenador
- **Linux y Mac:** `curl`, `openssl` y `nc` suelen venir instalados. Si falta `telnet`, instálalo con el gestor de paquetes (por ejemplo, `sudo apt install telnet` o `brew install telnet`).
- **Windows:** usa el terminal de [WSL](https://learn.microsoft.com/es-es/windows/wsl/install), que es un Linux dentro de Windows, e instala lo que falte como en Codespaces.

> 🔍 **Nota:** _El servicio público `httpbin.org` a veces está saturado. Si no responde, espera unos minutos y vuelve a intentarlo._

> 🔍 **Nota:** _Como va a ser necesario durante los ejercicios repetir el mismo comando en cada paso, puedes utilizar la tecla <kbd>↑</kbd> en el terminal para recuperar el último comando ejecutado._

[^1]: Si el enlace anterior no funciona, [crea](https://github.com/codespaces/new) el Codespace en el repo `github/codespaces-blank`