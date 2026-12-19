import base64

PNG_1PX = (
    "data:image/png;base64,"
    + base64.b64encode(
        bytes.fromhex(
            "89504e470d0a1a0a0000000d4948445200000001000000010806000000"
            "1f15c4890000000d49444154789c6360000002000100e221bc330000"
            "000049454e44ae426082"
        )
    ).decode()
)


def register_and_login(
    client,
    email="perfil@stockpilot.com",
    password="SenhaPerfil123",
):
    client.post(
        "/auth/register",
        json={"name": "Perfil Teste", "email": email, "password": password},
    )

    response = client.post(
        "/auth/login",
        json={"email": email, "password": password},
    )

    token = response.json()["access_token"]

    return {"Authorization": f"Bearer {token}"}


def test_user_response_includes_empty_avatar(client, db):
    headers = register_and_login(client)

    response = client.get("/auth/me", headers=headers)

    assert response.status_code == 200
    assert response.json()["avatar_url"] is None


def test_update_profile_name_and_email(client, db):
    headers = register_and_login(client)

    response = client.patch(
        "/auth/me",
        headers=headers,
        json={"name": "  Novo Nome  ", "email": "NOVO@stockpilot.com"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Novo Nome"
    assert data["email"] == "novo@stockpilot.com"


def test_update_profile_rejects_email_in_use(client, db):
    register_and_login(client, email="outro@stockpilot.com")
    headers = register_and_login(client)

    response = client.patch(
        "/auth/me",
        headers=headers,
        json={"email": "outro@stockpilot.com"},
    )

    assert response.status_code == 409


def test_update_profile_requires_a_field(client, db):
    headers = register_and_login(client)

    response = client.patch("/auth/me", headers=headers, json={})

    assert response.status_code == 422


def test_update_profile_requires_authentication(client, db):
    response = client.patch("/auth/me", json={"name": "Sem Token"})

    assert response.status_code in (401, 403)


def test_change_password(client, db):
    headers = register_and_login(client)

    response = client.post(
        "/auth/me/password",
        headers=headers,
        json={
            "current_password": "SenhaPerfil123",
            "new_password": "NovaSenha456",
        },
    )

    assert response.status_code == 204

    old_login = client.post(
        "/auth/login",
        json={"email": "perfil@stockpilot.com", "password": "SenhaPerfil123"},
    )
    new_login = client.post(
        "/auth/login",
        json={"email": "perfil@stockpilot.com", "password": "NovaSenha456"},
    )

    assert old_login.status_code == 401
    assert new_login.status_code == 200


def test_change_password_with_wrong_current_password(client, db):
    headers = register_and_login(client)

    response = client.post(
        "/auth/me/password",
        headers=headers,
        json={
            "current_password": "SenhaErrada999",
            "new_password": "NovaSenha456",
        },
    )

    assert response.status_code == 400


def test_change_password_rejects_same_password(client, db):
    headers = register_and_login(client)

    response = client.post(
        "/auth/me/password",
        headers=headers,
        json={
            "current_password": "SenhaPerfil123",
            "new_password": "SenhaPerfil123",
        },
    )

    assert response.status_code == 400


def test_update_and_remove_avatar(client, db):
    headers = register_and_login(client)

    response = client.put(
        "/auth/me/avatar",
        headers=headers,
        json={"avatar": PNG_1PX},
    )

    assert response.status_code == 200
    assert response.json()["avatar_url"] == PNG_1PX

    me = client.get("/auth/me", headers=headers)
    assert me.json()["avatar_url"] == PNG_1PX

    removed = client.delete("/auth/me/avatar", headers=headers)

    assert removed.status_code == 200
    assert removed.json()["avatar_url"] is None


def test_avatar_rejects_non_image_payload(client, db):
    headers = register_and_login(client)

    response = client.put(
        "/auth/me/avatar",
        headers=headers,
        json={"avatar": "https://example.com/foto.png"},
    )

    assert response.status_code == 422


def test_avatar_rejects_oversized_payload(client, db):
    headers = register_and_login(client)

    response = client.put(
        "/auth/me/avatar",
        headers=headers,
        json={"avatar": "data:image/png;base64," + "A" * 800_000},
    )

    assert response.status_code == 422
