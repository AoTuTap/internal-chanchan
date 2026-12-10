FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
ARG SERVICE
COPY pom.xml .
COPY services ./services
RUN mvn -B -pl "services/${SERVICE}/starter" -am -DskipTests package \
    && cp "services/${SERVICE}/starter/target/${SERVICE}-"*.jar /workspace/service.jar

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN mkdir /app/data && chown 10001:10001 /app/data
COPY --from=build /workspace/service.jar /app/service.jar
USER 10001:10001
ENTRYPOINT ["java", "-jar", "/app/service.jar"]
