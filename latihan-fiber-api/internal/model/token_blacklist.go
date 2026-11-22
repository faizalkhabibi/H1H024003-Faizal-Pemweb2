package model

import "time"

type TokenBlacklist struct {
    ID        uint      `gorm:"primaryKey" json:"id"`
    Token     string    `gorm:"size:700;uniqueIndex" json:"-"`
    ExpiredAt time.Time `json:"expired_at"`
    CreatedAt time.Time `json:"created_at"`
}