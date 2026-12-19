import re
from datetime import datetime

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
    model_validator,
)

# Foto de perfil enviada como data URI (já redimensionada no app).
# ~700 KB de texto base64 ≈ 500 KB de imagem — folga para 512x512 em JPEG.
AVATAR_MAX_LENGTH = 700_000
AVATAR_PATTERN = re.compile(
    r"^data:image/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$"
)


class RegisterRequest(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=120,
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128,
    )


class LoginRequest(BaseModel):
    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128,
    )


class UserResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
    )

    id: int
    name: str
    email: EmailStr
    role: str
    avatar_url: str | None = None
    is_active: bool
    created_at: datetime
    updated_at: datetime

class RefreshTokenRequest(BaseModel):
    refresh_token: str = Field(
        min_length=1,
    )


class LoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    user: UserResponse




class UpdateProfileRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str | None = Field(
        default=None,
        min_length=2,
        max_length=120,
    )

    email: EmailStr | None = None

    @field_validator("name")
    @classmethod
    def normalize_name(cls, value: str | None) -> str | None:
        if value is None:
            return None

        normalized = value.strip()

        if len(normalized) < 2:
            raise ValueError("Name must have at least 2 characters.")

        return normalized

    @model_validator(mode="after")
    def require_any_field(self):
        if self.name is None and self.email is None:
            raise ValueError("Inform at least one field to update.")

        return self


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(
        min_length=1,
        max_length=128,
    )

    new_password: str = Field(
        min_length=8,
        max_length=128,
    )


class UpdateAvatarRequest(BaseModel):
    avatar: str = Field(
        min_length=1,
        max_length=AVATAR_MAX_LENGTH,
    )

    @field_validator("avatar")
    @classmethod
    def validate_avatar(cls, value: str) -> str:
        value = value.strip()

        if not AVATAR_PATTERN.match(value):
            raise ValueError(
                "Avatar must be a base64 image (jpeg, png or webp)."
            )

        return value
