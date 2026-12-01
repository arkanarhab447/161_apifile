module.exports = (sequelize, DataTypes) => {
  const Penulis = sequelize.define("Penulis", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    nama: {
      type: DataTypes.STRING,
      allowNull: false
    },
     password: {
      type: DataTypes.STRING,
      allowNull: false
    }
 }, {
    tableName: "penulis",
    timestamps: true
  });

  Penulis.associate = (models) => {
    Penulis.hasMany(models.Komik, {
      foreignKey: "penulis_id",
      as: "komik"
    });
  };

  return Penulis;
};