from django.db import models
from django.contrib.auth.models import User

class Task(models.Model):
    STATES = [
        ('pendiente', 'Pendiente'),
        ('en_progreso', 'En progreso'),
        ('completada', 'Completada'),
    ]

    usuario = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='tasks'
    )
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)
    creation_date = models.DateTimeField(auto_now_add=True)
    expiration_date = models.DateField(blank=True, null=True)
    state = models.CharField(
        max_length=20,
        choices=STATES,
        default='pendiente'
    )

    def __str__(self):
        return self.titulo
