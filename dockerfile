FROM jenkins/jenkins:slim
USER root
RUN curl -SSL https://get.docker.com/ | sh
USER jenkins