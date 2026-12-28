## TypeScript {#ts}

```ts
import MarkdownIt from 'markdown-it'
import prism from 'markdown-it-prism'

import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-java'

// this is just a test function, much like how this is a test comment.
function component(prism: boolean) {
  const md = new MarkdownIt()
  md.use(prism)
  const element = document.createElement('div')
  element.innerHTML = md.render(`
Here is some *code*:
\`\`\`java
public class Test {
  public void foo() {}
}
\`\`\`
`)

  return element
}

document.body.appendChild(component(true))
```

## HTML {#html}

```html
<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <title>Code Theme Vars</title>
    <meta name="description" content="A customizable code theme using CSS variables." />
  </head>

  <body class="font-sans dark:text-white dark:bg-hex-121212">
    <div id="root"></div>
    <noscript>Please enable JavaScript to use this application.</noscript>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

## CSS {#css}

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#root {
  height: 100%;
}

html.dark {
  --theme-foreground: #fafafa;
  --theme-background: #0a0a0a;

  background: #121212;
}

@keyframes drawing {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: var(--offset);
  }
}
```

## JSON {#json}

```json
{
  "squadName": "Super hero squad",
  "homeTown": "Metro City",
  "formed": 2016,
  "secretBase": "Super tower",
  "active": true,
  "members": [
    {
      "name": "Molecule Man",
      "age": 29,
      "secretIdentity": "Dan Jukes",
      "powers": ["Radiation resistance", "Turning tiny", "Radiation blast"]
    },
    {
      "name": "Madame Uppercut",
      "age": 39,
      "secretIdentity": "Jane Wilson",
      "powers": ["Million tonne punch", "Damage resistance", "Superhuman reflexes"]
    }
  ],
  "from": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON"
}
```

## Java {#java}

```java
package com.example;

import org.junit.jupiter.api.Test;

import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;
import java.lang.management.MemoryUsage;

/**
 * @author naihe
 * @date 12/28 26
 */
public class SimpleTest {

    @Test
    void test23() {
        MemoryMXBean mxBean = ManagementFactory.getMemoryMXBean();
        MemoryUsage heapMemoryUsage = mxBean.getHeapMemoryUsage();
        long usageInit = heapMemoryUsage.getInit();
        System.out.printf("Init: %sMB\n", usageInit / 1024 / 1024);
        long usageUsed = heapMemoryUsage.getUsed();
        System.out.printf("Used: %sMB\n", usageUsed / 1024 / 1024);
        long usageCommitted = heapMemoryUsage.getCommitted();
        System.out.printf("Committed: %sMB\n", usageCommitted / 1024 / 1024);
        long usageMax = heapMemoryUsage.getMax();
        System.out.printf("Max: %sMB\n", usageMax / 1024 / 1024);

        mxBean.gc();
    }
}
```

## Python {#python}

```py
"""
read weather file.
"""
import csv

if __name__ == '__main__':
    with open('/China-City-List-latest.csv', 'r', encoding='utf-8') as f:
        city = csv.DictReader(f)
        list_city = list(city)
        for _city in list_city:
            if str(_city['Location_Name_ZH']).__contains__('上海'):
                print(_city)
        f.close()
```

## Go {#go}

```go
package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/gorilla/websocket"
)

var upgrader = websocket.Upgrader{
	ReadBufferSize:  1024,
	WriteBufferSize: 1024,
	CheckOrigin: func(r *http.Request) bool {
		return true
	},
}

func main() {
	http.HandleFunc("/echo", func(w http.ResponseWriter, r *http.Request) {
		conn, err := upgrader.Upgrade(w, r, nil)
		if err != nil {
			log.Fatalln(fmt.Errorf("websocket upgrader error: %v", err))
			return
		}
		for {
			t, data, err := conn.ReadMessage()
			if err != nil {
				return
			}
			fmt.Printf("%s sent: %s", conn.RemoteAddr(), string(data))
			if err = conn.WriteMessage(t, []byte(fmt.Sprintf(`received(%d)`, t))); err != nil {
				return
			}
		}
	})
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "ws.html")
	})
	http.ListenAndServe(":1024", nil)
}
```

## Rust {#rust}

```rust
use std::fs;

struct Developer {
    name: String,
    email: Option<String>,
    salary: u8,
}

impl Developer {
    fn new(name: String) -> Developer {
        Developer {
            name,
            email: None,
            salary: 0,
        }
    }
}

fn main() {
    let mut dev = Developer::new(String::from("Young"));
    dev.add_salary(100);
    dev.check();
    let output = fs::read_to_string(".gitignore").unwrap();
    println!("{:p}", &output.as_ptr());
}
```

## Shell {#shell}

```shell
#!/bin/bash
# weather.sh
# Copyright 2018 computer-geek64. All rights reserved.

program=Weather
version=1.1
year=2018
developer=computer-geek64

case $1 in
-h | --help)
	echo "$program $version"
	echo "Copyright $year $developer. All rights reserved."
	echo
	echo "Usage: weather [options]"
	echo "Option          Long Option             Description"
	echo "-h              --help                  Show the help screen"
	echo "-l [location]   --location [location]   Specifies the location"
	;;
-l | --location)
	curl https://wttr.in/$2
	;;
*)
	curl https://wttr.in
	;;
esac
```

## SQL {#sql}

```sql
USE AdventureWorks2022; # comment
GO
IF OBJECT_ID('dbo.NewProducts', 'U') IS NOT NULL
    DROP TABLE dbo.NewProducts;
GO
ALTER DATABASE AdventureWorks2022 SET RECOVERY BULK_LOGGED;
GO

SELECT * INTO dbo.NewProducts
FROM Production.Product
WHERE ListPrice > $25
AND ListPrice < $100;
GO
ALTER DATABASE AdventureWorks2022 SET RECOVERY FULL;
GO
```
