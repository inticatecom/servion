---
icon: lucide/download
---

# Installation

The following guide helps you replicate the functionality of Servion to your local machine.

!!! danger "Installation Method"

    Source build is currently the only way to install Servion due to it's early stages of development. In the future, Docker will be the primary method for installing the panel.

### Source Build

!!! warning "Dependencies"

    Since this is a build made directly on your computer, dependencies are required to successfully bring the application online. [.NET 10](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) is required for starting the backend & [Node.js](https://nodejs.org/en) with a compatible package manager is required as well to run the frontend.

You can clone Servion to your machine by using [Git](https://git-scm.com/). The following command will clone Servion to the a relative path `servion/`.

``` bash
git clone git@github.com:inticatecom/servion.git
```

Once cloned, move to the directory with:

``` bash
cd servion
```

Install the frontend dependencies with your package manager. In this example, we will be using [Bun](https://bun.sh/).

``` bash
bun install
```

### Docker Installation

Coming soon!
