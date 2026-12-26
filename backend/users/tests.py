import jwt
from django.conf import settings
from django.test import SimpleTestCase, TestCase
from rest_framework.test import APIClient, APIRequestFactory

from users.models import Barbearia, Cliente, ClienteUser
from users.viewsets.cliente.cliente_viewset import ClienteViewSet


class ClienteViewSetAuthenticationTests(SimpleTestCase):
    def test_create_authenticators_without_action(self):
        view = ClienteViewSet()

        authenticators = view.get_authenticators()

        self.assertEqual(
            [type(authenticator) for authenticator in authenticators],
            list(view.authentication_classes),
        )

    def test_create_does_not_run_jwt_authentication(self):
        view = ClienteViewSet()
        view.action = 'create'

        self.assertEqual(view.get_authenticators(), [])

    def test_create_request_uses_no_authenticators(self):
        view = ClienteViewSet()
        view.action_map = {'post': 'create'}
        request = APIRequestFactory().post('/api/clientes/')

        initialized_request = view.initialize_request(request)

        self.assertFalse(initialized_request.authenticators)


class LoginRefreshAuthenticatedRequestTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def _refresh(self, refresh_token):
        response = self.client.post(
            '/api/token/refresh/',
            {'refresh': refresh_token},
            format='json',
        )
        self.assertEqual(response.status_code, 200)
        return response.data['access']

    def _assert_user_type(self, access_token, expected_user_type):
        payload = jwt.decode(
            access_token,
            settings.SIMPLE_JWT['SIGNING_KEY'],
            algorithms=[settings.SIMPLE_JWT['ALGORITHM']],
        )
        self.assertEqual(payload['user_type'], expected_user_type)

    def test_barbearia_login_refresh_and_authenticated_request(self):
        barbearia = Barbearia.objects.create_user(
            email='barbearia@example.com',
            password='senha-segura',
            username='barbearia-teste',
            nome_barbearia='Barbearia Teste',
            nome_proprietario='Proprietário Teste',
        )

        login_response = self.client.post(
            '/api/barbearias/login/',
            {'email': barbearia.email, 'password': 'senha-segura'},
            format='json',
        )
        self.assertEqual(login_response.status_code, 200)

        refreshed_access = self._refresh(login_response.data['refresh'])
        self._assert_user_type(refreshed_access, 'barbearia')

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refreshed_access}')
        authenticated_response = self.client.get('/api/barbearias/update/')

        self.assertEqual(authenticated_response.status_code, 200)
        self.assertEqual(authenticated_response.data['email'], barbearia.email)

    def test_cliente_login_refresh_and_authenticated_request(self):
        barbearia = Barbearia.objects.create_user(
            email='barbearia-cliente@example.com',
            password='senha-segura',
            username='barbearia-cliente-teste',
            nome_barbearia='Barbearia Cliente Teste',
            nome_proprietario='Proprietário Teste',
        )
        cliente_user = ClienteUser.objects.create_user(
            email='cliente@example.com',
            password='senha-segura',
            nome='Cliente Teste',
        )
        Cliente.objects.create(barbearia=barbearia, user=cliente_user)

        login_response = self.client.post(
            '/api/clientes/login/',
            {'email': cliente_user.email, 'senha': 'senha-segura'},
            format='json',
        )
        self.assertEqual(login_response.status_code, 200)

        refreshed_access = self._refresh(login_response.data['refresh'])
        self._assert_user_type(refreshed_access, 'cliente')

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refreshed_access}')
        authenticated_response = self.client.get('/api/clientes/user-info/')

        self.assertEqual(authenticated_response.status_code, 200)
        self.assertEqual(authenticated_response.data['user']['email'], cliente_user.email)
