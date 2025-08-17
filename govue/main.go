package main

import (
	"govue/config"
	"govue/db"
	"govue/routes"
)

func main() {
	config.LoadEnv()

	db.InitDB()

	r := routes.SetupRouter()
	r.Run(":" + config.GetEnv("APP_PORT", "3000"))
}