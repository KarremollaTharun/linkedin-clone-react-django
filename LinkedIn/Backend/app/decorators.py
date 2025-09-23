# decorators.py
import jwt
from django.http import JsonResponse
from django.conf import settings

def jwt_required(view_func):
    def wrapper(request, *args, **kwargs):
        # 1️⃣ Get Authorization header
        token = request.COOKIES.get('access_token')
        # auth_header = request.headers.get("Authorization")
        #print('token: ',token)
        if not token:
            return JsonResponse({"error": "Unauthorized"}, status=401)

        # token = auth_header.split(" ")[1]
        # print("Auth header:", auth_header)
        # print("Decoded payload:", jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"], options={"verify_exp": False}))


        try:
            # 2️⃣ Decode JWT
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
            # Add user info to request
            # print(payload)
            request.user_id = payload.get("user_id")
            return view_func(request, *args, **kwargs)

        except jwt.ExpiredSignatureError:
            return JsonResponse({"error": "Token expired"}, status=401)
        except jwt.InvalidTokenError:
            return JsonResponse({"error": "Invalid token"}, status=401)

    return wrapper
