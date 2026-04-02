import re
from flask import render_template, Flask, request, redirect, url_for, make_response

app = Flask(__name__, template_folder='frontend', static_folder='frontend')

@app.route("/")
def index():
    return render_template('index/index.html')

@app.route("/request_parametrs")
def parametrs_page():
    parametrs: dict = request.args.to_dict()
    return render_template('parametrs/parametrs.html', parametrs=parametrs)

@app.route("/headers_page")
def headers_page():
    headers = request.headers.to_wsgi_list()
    return render_template('headers/headers.html', headers=headers)

@app.route("/cookie_page", methods=["GET", "POST"])
def cookie_page():
    if request.method == "POST":
        name = request.form.get("cookie_name", "").strip()
        value = request.form.get("cookie_value", "").strip()
        response = make_response(redirect(url_for("cookie_page")))
        if name:
            response.set_cookie(name, value)
        return response

    cookies = request.cookies.to_dict()
    return render_template('cookies/cookie.html', cookies=cookies)

@app.route("/auth", methods=["GET", "POST"])
def auth_page():
    form_data = None
    if request.method == "POST":
        form_data = {
            "username": request.form.get("username", ""),
            "password": request.form.get("password", ""),
        }
    return render_template('auth/auth.html', form_data=form_data)

@app.route("/phone", methods=["GET", "POST"])
def phone_page():
    error = None
    formatted = None
    phone_input = ""

    if request.method == "POST":
        phone_input = request.form.get("phone", "")
        allowed_extra = set(" ()-.+")
        invalid_chars = [c for c in phone_input if not c.isdigit() and c not in allowed_extra]

        if invalid_chars:
            error = "Недопустимый ввод. В номере телефона встречаются недопустимые символы."
        else:
            digits = re.sub(r'\D', '', phone_input)
            starts_with_code = phone_input.strip().startswith("+7") or digits.startswith("8")
            expected_len = 11 if starts_with_code else 10

            if len(digits) != expected_len:
                error = "Недопустимый ввод. Неверное количество цифр."
            else:
                if len(digits) == 10:
                    digits = "8" + digits
                else:
                    digits = "8" + digits[1:]
                formatted = f"8-{digits[1:4]}-{digits[4:7]}-{digits[7:9]}-{digits[9:11]}"

    return render_template('phone/phone.html', error=error, formatted=formatted, phone_input=phone_input)


if __name__ == "__main__":
    app.run(port=80)
