# Issue 19838

https://github.com/webpack/webpack/issues/19838

---

## Repro

1. Boot into container:
    ```sh
    ./bin/boot.sh
    ```
    - You can change the port mapping in `docker-compose.yml` (`SERVER_PORT`, and `ports`).
1. Install deps:
    ```sh
    npm i
    ```
1. Compile and start App:
    ```sh
    nr start
    ```
1. Navigate to the URL in the CLI output (should be http://localhost:3000 unless the port was changed).
    ![expected result](./expected.png)
1. Stop the Server (`CTRL + C`).
1. Install the problematic WP version:
    ```sh
    npm i -D -E webpack@5.96.0
    ```
1. Compile and start App:
    ```sh
    nr start
    ```
1. Navigate to the URL in the CLI output.
    ![error result](./error.png)