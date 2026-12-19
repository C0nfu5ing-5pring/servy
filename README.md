# Servy

Servy is my raspberry pi's and my website dashboard. It shows the temperature, memory usage and RAM usage of my raspberry pi 5 along with that, it also shows the status of my published websites that are hosted by my raspberry pi itself! Whenever a website goes down, i get a mail in my inbox.

## Images

![Screenshot](/client/public/home.png)

## Features

- Shows my RPI5's Temperature, RAM Usage and Storage Usage
- Live information is displayed every 2 minutes
- Shows status of all my websites whether they are up or down along with their respond time every 5 seconds
- Shows status of all the services on my RPI5 like mariadb and cloudflared
- Sends an email to my gmail address whenever a websites fails to respond more than 2 times
- Shows last checked details in the header (top-right)

## APIs

- [/api/checkAllwebsites](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/checkAllwebsites) --> checks all the websites' id, name, url, status,statusCode and respond time
- [/api/systemInformation](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/systemInformation) --> gives RPI5 system information like CPU Information which gives temperage and usage in bits, memory information which gives total, used, free and used memory and storage information which gives filesystem, mount, total, used, available strage
- [/api/checkwebsiteupordown](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/checkwebsiteupordown?url=https://servy-ruby.vercel.app) --> returns status, statusCode, time taken to respond, name and url of a particular website
- [/api/services](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/services) --> returns details of all the services like service name and it's satus
- [/api/websites/:id/stats](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/websites/4/stats) --> returns stats for a particular website like total checks, successfull checks, failed checks, uptime percentage and average response time
- [/api/websites/:id/checks](https://investigators-truly-legislative-enclosure.trycloudflare.com/api/websites/4/checks) --> returns the details of each check like the id, name, url, status, status code, response time and last checked at details

## Tech Stack

Frontend:

- Next.js
- Tailwind CSS
- JavaScript
- React (JSX)

Backend:

- Express.js
- Node.js

Databse:

- MySQL (MariaDB)

Libraries/Dependencies:

- dotenv --> for managing environment variables
- ReactRouter --> for transferring user to my other websites
- nodemailer --> for mailing me an alert when something goes down
- axios
- cors --> for resource sharing
- mysql2 --> for databse connectivity
- systeminformation --> to get RPI5's system information

Infrastructure and Hardware:

- Raspberry Pi 5 8GB RAM --> wrote just for the flex
- Cloudfare Private Tunnel --> for remote connectigity
- Vercel --> for deploying frontend
- PM2 --> so that the site's backend run without me manually starting it

## Usage

- I paired my RPI5 with the tv so i can see the dashboard 24/7

## AI Usage

- Not applicable

## Live site and Source Code

- [Live Site](https://servy-ruby.vercel.app/)
- [Source Code](https://github.com/C0nfu5ing-5pring/servy)
